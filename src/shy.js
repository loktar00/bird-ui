/* ---- Shy birds: they keep away from a mouse that comes close, and come back when it has moved on ---- */

import { COS_VIEW, SIN_VIEW } from './shaders.js';
import { clamp, mix } from './themes.js';
import { Flock, TAU, random } from './flock.js';

const RESTS_AFTER = 1; // seconds until birds are used to a mouse that does not move
const SAME_PLACE = 26; // a resting mouse may tremble this many pixels without scaring anybody

/* How the birds of a control take it. Set as "manner" on the control.
   radius: how near the mouse may come, in pixels. share: how many birds may be away at once, so that the shape
   stays readable. patience: seconds after which birds return although the mouse is still there. bold: seconds in
   which a bird that has just come back stays put. aloft: how many wait in the air, the rest lands beside.
   hop: birds only fly up and settle on the same place again, for controls in which every single bird counts. */
const MANNER = { radius: 34, share: 0.34, patience: 1.6, bold: 3.5, aloft: 0.55, reach: 34 };
const HOPS = { radius: 26, share: 1, hop: true, bold: 4 };
const MANNERS = {
  radio: HOPS,
  rating: HOPS,
  stepper: HOPS,
  flocks: { ...MANNER, radius: 26, share: 0.12 },
  loading: { ...MANNER, aloft: 1 },
  hold: null, // these birds are at work
  card: null,
  title: { radius: 128, share: 1, patience: 5, bold: 0.35, aloft: 0.86, reach: 120 },
};
const mannerOf = kind => (kind in MANNERS ? MANNERS[kind] : MANNER);

function distanceToWay(x, y, ax, ay, bx, by) {
  const dx = bx - ax,
    dy = by - ay,
    t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(x - ax - dx * t, y - ay - dy * t);
}

const shyness = {
  // Follows the mouse. Fingers and pens are not feared: there is nothing to see before they touch.
  watch(signal) {
    const p = this.pointer,
      listen = (target, type, run) => target.addEventListener(type, run, { passive: true, signal });
    Object.assign(p, { mouse: false, pressed: false, stirred: -9, quietUntil: 0, dirX: 0, dirY: 0 });
    listen(window, 'pointermove', e => {
      p.mouse = e.pointerType === 'mouse';
      const dx = e.clientX - (p.lastX ?? e.clientX),
        dy = e.clientY - (p.lastY ?? e.clientY),
        far = Math.hypot(dx, dy);
      p.lastX = e.clientX;
      p.lastY = e.clientY;
      if (!far) return; // the browser repeats the last position when the page scrolls
      p.stirred = this.time;
      p.dirX = mix(p.dirX, dx / far, 0.3);
      p.dirY = mix(p.dirY, dy / far, 0.3);
    });
    listen(window, 'pointerdown', () => (p.pressed = true));
    for (const type of ['pointerup', 'pointercancel', 'blur'])
      listen(window, type, () => {
        // Whoever clicks is using the control: leave its birds alone for a moment.
        p.pressed = false;
        p.quietUntil = this.time + 1.4;
      });
    listen(document, 'pointerleave', () => (p.mouse = false));
  },

  soothe(b) {
    b.beside = b.aloft = b.scare = null;
  },

  // Once per step: decide who is startled and who dares to return.
  watchPointer(dt) {
    const p = this.pointer,
      now = this.time,
      since = now - p.stirred,
      [fromX, fromY] = p.seen ?? [p.x, p.y]; // where the mouse was in the last step: a quick one passes many birds at once
    p.seen = [p.x, p.y];
    if (since > RESTS_AFTER) p.tame ??= [p.lastX ?? -1e4, p.lastY ?? -1e4];
    else if (p.tame && Math.hypot(p.lastX - p.tame[0], p.lastY - p.tame[1]) > SAME_PLACE) p.tame = null;
    const feared = this.shy && !this.reduced && p.mouse && !p.tame && since < RESTS_AFTER,
      startling = feared && !p.pressed && since < 0.12;
    if (!startling && !this.birds.some(b => b.scare)) return;

    const near = new Map(); // control -> its birds within reach, with their distance
    const away = new Map(); // control -> how many are away already
    for (const b of this.birds) {
      const c = b.home;
      if (!c || !b.spot) continue;
      if (b.scare) {
        away.set(c, (away.get(c) || 0) + 1);
        this.dare(b, feared && c.visible, dt);
        continue;
      }
      if (!startling || !c.visible || b.mode !== 'perch' || !c.manner || c.el.dataset.shy === 'false') continue;
      const [x, y] = this.onScreen(b),
        d = distanceToWay(x, y, fromX, fromY, p.x, p.y),
        m = c.manner;
      if (d > m.radius * 1.3) continue;
      if (b.spot.doze || b.spot.gray || b.spot.tuck) {
        // Sleeping birds stay. Now and then one opens an eye.
        if (b.spot.doze && !b.move && now > (c.peekAt || 0)) {
          c.peekAt = now + random(2.5, 5);
          this.start(b, 'peek', random(1.4, 2.2));
        }
        continue;
      }
      if (b.spot.glue && !(c.pause && !c.playing)) continue; // busy: these ride on something that moves
      if (now < (b.boldUntil || 0)) continue;
      const courage = mix(0.75, 1.25, (b.seed * 7.13) % 1) * (b.meal > 0 ? 0.45 : 1); // nobody likes to leave a meal
      if (d < m.radius * courage) near.has(c) ? near.get(c).push([d, b]) : near.set(c, [[d, b]]);
    }
    for (const [c, birds] of near) {
      const m = c.manner,
        room = m.share < 1 ? Math.floor(c.birds.length * m.share) - (away.get(c) || 0) : birds.length;
      if (room < 1) continue;
      birds.sort((a, b) => a[0] - b[0]);
      for (const [d, b] of birds.slice(0, room)) this.startle(b, m, d);
    }
  },

  // The middle of a bird as it is seen on the page.
  onScreen(b) {
    return [b.x, b.z * SIN_VIEW - b.y * COS_VIEW - b.scale * 0.45];
  },

  startle(b, m, distance) {
    const p = this.pointer,
      delay = (distance / m.radius) * 0.05 + random(0, 0.05),
      c = b.home;
    b.meal = 0;
    b.stepX = b.stepZ = 0;
    if (m.hop) {
      // Straight up and down again, always above the place it stands for.
      const plan = this.planFlight('dive', c, {});
      plan.strength = random(9, 15);
      b.boldUntil = this.time + m.bold + random(0, 1);
      this.send(b, plan, {});
      return;
    }
    // Away from the mouse, and a little in the direction it is moving.
    const [x, y] = this.onScreen(b);
    let ux = x - p.x + p.dirX * 8,
      uy = y - p.y + p.dirY * 8;
    const l = Math.hypot(ux, uy) || 1;
    ux /= l;
    uy /= l;
    b.scare = { since: 0, calm: random(0.12, 0.75) };
    const plan = Object.assign(this.planFlight('scatter', c, {}), { cx: p.x, cz: p.y / SIN_VIEW, strength: m.reach * random(0.5, 1) });
    if (Math.random() < m.aloft) {
      const away = m.reach * random(0.4, 1.1);
      b.aloft = {
        x: b.x + ux * away,
        y: clamp(m.reach * random(0.9, 1.9), 42, 190),
        z: b.z + (uy * away) / SIN_VIEW,
        radius: clamp(m.reach * random(0.3, 0.7), 14, 70),
        turn: (Math.random() < 0.5 ? -1 : 1) * random(2.2, 3.6),
        angle: random(0, TAU),
      };
    } else b.beside = this.placeBeside(b, ux, uy, m);
    this.send(b, plan, { quick: 0.8, delay: () => delay });
  },

  // A free place on the ground next to the control, never on the label below it.
  placeBeside(b, ux, uy, m) {
    const c = b.home,
      [px, py] = [this.pointer.x, this.pointer.y];
    let best = null,
      most = -1;
    for (let i = 0; i < 6; i++) {
      const angle = Math.atan2(uy, ux) + random(-0.7, 0.7),
        r = m.radius * 1.35 + random(8, 14 + m.reach * 0.6),
        x = px + Math.cos(angle) * r,
        y = clamp(py + Math.sin(angle) * r + b.scale * 0.45, c.y - 6, c.y + c.height + 4);
      let free = Math.hypot(x - px, y - py) * 0.6;
      for (const o of c.birds)
        if (o !== b) free = Math.min(free, Math.hypot((o.beside?.[0] ?? o.x) - x, (o.beside?.[2] ?? o.z) * SIN_VIEW - y));
      if (free > most) [best, most] = [[x, 0, y / SIN_VIEW], free];
    }
    return best;
  },

  // A bird that is away waits until its place is clear, or until it is used to the mouse.
  dare(b, feared, dt) {
    const p = this.pointer,
      m = b.home.manner || MANNER,
      s = b.scare,
      home = this.spotWorld(b.home, b.spot);
    s.since += dt;
    const near = Math.hypot(home[0] - p.x, home[2] * SIN_VIEW - home[1] * COS_VIEW - b.scale * 0.45 - p.y) < m.radius * 1.3;
    if (feared && near && s.since < m.patience) return;
    if ((s.calm -= dt) > 0 || s.since < 0.35) return;
    const late = s.since;
    this.soothe(b);
    b.boldUntil = this.time + m.bold * random(0.8, 1.2);
    const plan = this.planFlight(this.chooseKind(''), b.home, { reach: m.reach * 0.6 });
    this.send(b, plan, { quick: late > 0.6 ? 0.2 : 0.6 });
  },

  // Flying loops around a point in the air. Returns the acceleration, for banking into the turn.
  circle(b, dt) {
    const a = b.aloft,
      [wx, wz] = this.wind(b.x, b.z);
    a.angle += a.turn * dt;
    const goal = [a.x + Math.cos(a.angle) * a.radius, a.y + Math.sin(a.angle * 0.7 + b.seed) * 14, a.z + Math.sin(a.angle) * a.radius],
      flow = [-Math.sin(a.angle) * a.radius * a.turn, 0, Math.cos(a.angle) * a.radius * a.turn];
    let ax = (goal[0] - b.x) * 26 + (flow[0] - b.vx) * 7 + (b.pushX || 0) * 1500 + wx * 260,
      ay = (goal[1] - b.y) * 26 - b.vy * 7 + (b.pushY || 0) * 1500,
      az = (goal[2] - b.z) * 26 + (flow[2] - b.vz) * 7 + (b.pushZ || 0) * 1500 + wz * 260;
    const force = Math.hypot(ax, ay, az),
      most = 3400;
    if (force > most) [ax, ay, az] = [ax, ay, az].map(v => (v * most) / force);
    b.vx += ax * dt;
    b.vy += ay * dt;
    b.vz += az * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.z += b.vz * dt;
    if (b.y < 8) {
      b.y = 8;
      b.vy = Math.max(b.vy, 0);
    }
    b.flightTime = 1.6;
    b.timeLeft = Math.max(0.6, 1.6 - (b.scare?.since || 0)); // it beats hard at first and glides later
    return [ax, az];
  },
};

Object.assign(Flock.prototype, shyness);

export { mannerOf };
