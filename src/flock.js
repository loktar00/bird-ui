import { SEED_SIZE, SPECIES, THEMES, clamp, mix } from './themes.js';
import { BIT, COS_VIEW, SIN_VIEW } from './shaders.js';

/* ---- 3. The flock: every bird is steered, nothing is a recorded animation ---- */

const CROW = 6,
  MAX_BIRDS = 1600,
  MAX_BITS = 1400,
  MAX_GRAINS = 5000; // seed that is written on the ground
const FLIGHT_KINDS = ['sweep', 'swirl', 'dive', 'scatter', 'wave', 'split'];

const TAU = Math.PI * 2;
const ease = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const random = (lo = 0, hi = 1) => lo + Math.random() * (hi - lo);
const follow = (value, target, rate, dt) => value + (target - value) * (1 - Math.exp(-rate * dt));
const wrapAngle = a => a - TAU * Math.round(a / TAU);

// Moves a value the way a muscle does: it starts softly, arrives softly and then stands still.
function reach(b, key, target, speed, dt) {
  const v = key + 'Speed',
    x = b[key] - target;
  let rate = b[v] || 0;
  if (x === 0 && rate === 0) return;
  const j = (rate + speed * x) * dt,
    decay = Math.exp(-speed * dt);
  rate = (rate - speed * j) * decay;
  let left = (x + j) * decay;
  if (Math.abs(left) < 0.0012 && Math.abs(rate) < 0.01) left = rate = 0;
  b[key] = target + left;
  b[v] = rate;
  b.moving = true;
}
// Follows a value and lands on it exactly.
const chase = (value, target, rate, dt) => {
  const v = follow(value, target, rate, dt);
  return Math.abs(v - target) < 0.0015 ? target : v;
};

class Bird {
  constructor(species) {
    const s = SPECIES[species];
    Object.assign(this, {
      species,
      info: s,
      seed: random(0, 100),
      sizeFactor: random(0.95, 1.05),
      scale: 1,
      moving: true,
      turnSide: Math.random() < 0.5 ? -1 : 1,
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: 0,
      pitch: s.pitch,
      roll: 0,
      mode: 'fly',
      home: null,
      spot: null,
      wait: 0,
      timeLeft: 1,
      flightTime: 1,
      maneuver: null,
      exit: null,
      fold: 0,
      beatPhase: random(0, TAU),
      beatSize: 1,
      flare: 0,
      legs: 1,
      tail: 0.3,
      tailPitch: 0,
      headYaw: 0,
      headPitch: 0,
      neck: 0,
      puff: 1,
      blink: 0,
      gray: 0,
      doze: 0,
      peek: 0,
      tuck: 0,
      alpha: 1,
      alphaTarget: 1,
      crest: s.crest,
      sink: 0.3,
      gate: null,
      descent: null,
      stretch: 0,
      move: '',
      moveTime: 0,
      moveLength: 1,
      moveSide: 1,
      rest: random(1, 14),
      meal: 0,
      peckTime: 0,
      peckGoal: null,
      lookYaw: random(-0.5, 0.5),
      lookPitch: 0,
      glanceTimer: random(0, 1),
      stance: 0,
      hop: 0,
      spotSpeed: 0,
      lastSpotHeight: 0,
      flutter: 0,
      glide: 0,
      age: 0,
      walk: 0,
    });
    this.scale = s.pixels * this.sizeFactor;
  }
}

class Flock {
  constructor() {
    this.birds = [];
    this.bits = [];
    this.heaps = []; // seed that is written on the ground (see title.js)
    this.time = 0;
    this.bag = [];
    this.lastKind = '';
    this.theme = THEMES.songbirds;
    this.reduced = false;
    this.pace = 1;
    this.breath = true;
    this.inAir = 0;
    this.changed = true;
    this.pointer = { x: -1e4, y: -1e4, moved: 0 };
    this.view = { left: 0, top: 0, width: 1, height: 1 }; // the visible part of the page
    this.windAngle = random(0, TAU);
  }

  // One wind for the whole page: a slow drift with gusts that travel across it.
  wind(x, z) {
    const t = this.time,
      a = this.windAngle + 0.6 * Math.sin(t * 0.13) + 0.3 * Math.sin(t * 0.31 + 1.7);
    const gust = 0.5 + 0.5 * Math.sin((x * Math.cos(a) + z * Math.sin(a)) * 0.004 - t * 1.5) * Math.sin(t * 0.7 + x * 0.0011);
    return [Math.cos(a) * gust, Math.sin(a) * gust * 0.6, gust];
  }

  // A different kind of flight each time, never the same twice in a row.
  chooseKind(previous) {
    const options = FLIGHT_KINDS.filter(k => k !== previous && k !== this.lastKind);
    return (this.lastKind = options[Math.floor(Math.random() * options.length)]);
  }

  nextSpecies() {
    if (!this.bag.length) {
      this.bag = [...this.theme.birds];
      for (let i = this.bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]];
      }
    }
    return this.bag.pop();
  }
  // Does this bird belong in this spot under the current theme?
  fits(b, spot) {
    return spot.species != null ? b.species === spot.species : this.theme.birds.includes(b.species);
  }

  // Where a bird belongs right now: on its spot, or beside it while it is shy (see shy.js).
  goal(b) {
    return b.beside || this.spotWorld(b.home, b.spot);
  }
  spotWorld(control, spot) {
    return [control.x + spot.x, spot.h || 0, (control.y + spot.y) / SIN_VIEW];
  }

  /* Give a control a new set of landing spots. Birds already on a spot with the same key stay.
     The others fly to the nearest free one, spare birds leave and missing birds are called in. */
  settle(control, spots, options = {}) {
    const free = new Map(spots.map(s => [s.key, s])),
      spare = [];
    for (const b of control.birds) {
      const same = b.spot && free.get(b.spot.key);
      if (same && this.fits(b, same)) {
        b.spot = same;
        free.delete(same.key);
      } else spare.push(b);
    }
    // A bird that already stands where a new spot is simply keeps standing there.
    for (let i = spare.length - 1; i >= 0; i--) {
      const b = spare[i];
      if (b.mode !== 'perch') continue;
      for (const s of free.values()) {
        if (!this.fits(b, s)) continue;
        const w = this.spotWorld(control, s);
        if (Math.hypot(b.x - w[0], b.y - w[1], b.z - w[2]) < 5) {
          this.soothe(b);
          b.spot = s;
          free.delete(s.key);
          spare.splice(i, 1);
          break;
        }
      }
    }
    if (!free.size && !spare.length) return;
    const kind = options.kind || this.chooseKind(control.lastKind);
    control.lastKind = kind;
    const plan = this.planFlight(kind, control, options);
    const takeNearest = (pool, w, limit, spot) => {
      let best = -1,
        bestDistance = limit;
      for (let i = 0; i < pool.length; i++) {
        const b = pool[i];
        if (!b || !this.fits(b, spot)) continue;
        const d = Math.hypot(b.x - w[0], b.z - w[2], b.y - w[1]) * random(0.85, 1.25);
        if (d < bestDistance) {
          best = i;
          bestDistance = d;
        }
      }
      return best;
    };
    const waiting = [...free.values()],
      arrivals = [];
    if (!options.keepOrder)
      for (let i = waiting.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [waiting[i], waiting[j]] = [waiting[j], waiting[i]];
      }
    const roaming = this.birds.filter(b => !b.home && b.mode === 'fly' && b.alpha > 0.5);
    for (const spot of waiting) {
      const w = this.spotWorld(control, spot);
      let i = this.reduced ? -1 : takeNearest(spare, w, 1e9, spot),
        bird;
      if (i >= 0) {
        bird = spare[i];
        spare.splice(i, 1);
      } else if (!this.reduced && control.visible && !options.instant && (i = takeNearest(roaming, w, 620, spot)) >= 0) {
        bird = roaming[i];
        roaming.splice(i, 1);
        this.adopt(bird, control);
      } else {
        bird = this.callIn(control, spot, plan, options);
        arrivals.push(bird);
      }
      if (!bird) continue;
      this.soothe(bird);
      bird.spot = spot;
      if (bird.mode !== 'perch' || !bird.fresh) this.send(bird, plan, options);
      bird.fresh = false;
    }
    for (const b of spare) this.release(b, plan);
  }

  planFlight(kind, control, options) {
    const angle = options.angle ?? random(0, TAU),
      size = options.reach ?? clamp(Math.max(control.width, 90) * 0.55, 60, 170);
    return {
      kind,
      angle,
      strength: size * random(0.75, 1.45),
      turn: Math.random() < 0.5 ? -1 : 1,
      spin: random(3.5, 6.5),
      climb: random(0.7, 1.5),
      cx: control.x + control.width / 2,
      cz: (control.y + control.height / 2) / SIN_VIEW,
      straggler: 0,
      order: 0,
      exitAngle: options.exitAngle ?? (Math.random() < 0.5 ? Math.PI : 0) + random(-0.5, 0.5),
      enterSide: options.enterSide ?? 0,
    };
  }

  adopt(bird, control) {
    bird.home = control;
    control.birds.push(bird);
    bird.exit = null;
  }

  // A new bird comes in from beyond the nearest edge of the screen, or is simply there when nobody can see it.
  callIn(control, spot, plan, options) {
    if (this.birds.length >= MAX_BIRDS) return null;
    const b = new Bird(spot.species ?? this.nextSpecies());
    this.birds.push(b);
    this.adopt(b, control);
    b.gray = spot.gray || 0;
    b.doze = spot.doze || 0;
    const [tx, ty, tz] = this.spotWorld(control, spot);
    if (this.reduced || options.instant || !control.visible || options.onSpot) {
      Object.assign(b, {
        x: tx,
        y: ty,
        z: tz,
        mode: 'perch',
        fold: options.onSpot ? 0 : 1,
        legs: 0,
        yaw: spot.yaw || 0,
        fresh: true,
        tuck: spot.tuck || 0,
      });
      if (this.reduced) {
        b.alpha = 0;
        b.alphaTarget = 1;
      }
      return b;
    }
    const v = this.view,
      cx = tx - v.left,
      side = plan.enterSide || (cx + random(-160, 160) < v.width / 2 ? -1 : 1);
    plan.enterSide = plan.enterSide || side;
    const far = b.scale * 3 + random(0, 150);
    b.x = side < 0 ? v.left - far : v.left + v.width + far;
    b.y = random(50, 210);
    b.z = tz + (random(-120, 120) + Math.sin(plan.angle) * 160) / SIN_VIEW;
    // Controls in the middle of a wide page are reached sooner from above.
    const fromTop = tz * SIN_VIEW - v.top,
      fromSide = Math.abs(tx - b.x);
    if (!options.grand && fromTop < fromSide * 0.62) {
      b.x = tx + random(-190, 190) + Math.cos(plan.angle) * 160;
      b.y = ((fromTop + far) / COS_VIEW) * 0.55 + 40;
      b.z = tz - ((fromTop + far) * 0.55) / SIN_VIEW;
    }
    b.vx = (tx - b.x) * 1.1;
    b.vy = 0;
    b.vz = (tz - b.z) * 1.1;
    b.yaw = Math.atan2(b.vx, b.vz);
    b.pitch = 0;
    b.fromAfar = true;
    return b;
  }

  /* Point a bird at its spot. A perched bird crouches a moment first, a flying one turns in mid-air.
     The flight has two parts. The bird is steered to a gate above its spot, behind it as seen on the page,
     and from there it brakes and sinks. The descent can only go down, so a landing is always final. */
  send(b, plan, options = {}) {
    if (this.reduced) return;
    const [tx, ty, tz] = this.goal(b),
      distance = Math.hypot(tx - b.x, ty - b.y, tz - b.z);
    const heavy = clamp((b.scale - 21) / 11, 0, 1),
      quick = options.quick || 0;
    plan.order++;
    let wait = 0.02 + heavy * 0.09 + random(0, 0.11),
      T = 0.52 + distance / 1900 + heavy * 0.06 + random(0, 0.14);
    if (b.fromAfar) {
      wait = 0;
      T =
        (options.grand ? clamp(0.62 + distance / 1500, 0.75, 1.5) : clamp(0.5 + distance / 1900, 0.58, 0.9)) +
        random(0, 0.14) +
        heavy * 0.05;
      b.fromAfar = false;
    }
    if (plan.kind === 'wave') wait += clamp((b.x - b.home.x) / Math.max(b.home.width, 1), 0, 1) * 0.12;
    if (plan.straggler < 2 && plan.order > 4 && Math.random() < 0.1) {
      plan.straggler++;
      wait += random(0.14, 0.26);
      T += 0.08;
    }
    if (quick) {
      wait *= 0.3;
      T = mix(T, 0.34 + distance / 1700, quick);
    }
    if (options.delay) wait += options.delay(b.spot);
    if (b.mode === 'ready') b.wait = Math.min(b.wait, wait);
    else {
      b.wait = b.mode === 'perch' ? wait : 0;
      b.mode = b.mode === 'perch' ? 'ready' : 'fly';
    }
    const near = clamp(distance / 90, 0.35, 1),
      from = tx - b.x;
    b.descent = null;
    b.sink = mix(0.34, 0.27, quick) + heavy * 0.03 + random(0, 0.04);
    b.gate = [
      -Math.sign(from || random(-1, 1)) * random(6, 30) * near,
      random(20, 34) * mix(1, 0.7, quick) * (1 + heavy * 0.2),
      (-random(8, 24) * near) / SIN_VIEW,
    ];
    b.timeLeft = b.flightTime = Math.max(T, b.sink + 0.24);
    const local = clamp(distance / 200, 0.35, 1.6);
    b.maneuver = {
      kind: plan.kind,
      angle: plan.angle,
      strength: plan.strength * local * random(0.75, 1.25) * (quick ? 0.4 : 1),
      turn: plan.turn,
      spin: plan.spin,
      climb: plan.climb * random(0.8, 1.25),
      phase: random(-0.35, 0.35),
      own: random(0, TAU),
      side: Math.random() < 0.5 ? -1 : 1,
      cx: plan.cx,
      cz: plan.cz,
    };
  }

  release(b, plan) {
    const c = b.home;
    if (c) {
      const i = c.birds.indexOf(b);
      if (i >= 0) c.birds.splice(i, 1);
    }
    this.soothe(b);
    b.home = null;
    b.spot = null;
    b.descent = null;
    if (this.reduced) {
      b.mode = 'fade';
      b.alphaTarget = 0;
      return;
    }
    if (c && !c.visible) {
      b.mode = 'gone';
      return;
    }
    const v = this.view,
      angle = plan.exitAngle + random(-0.3, 0.3),
      away = Math.cos(angle) >= 0 ? 1 : -1;
    const x = away > 0 ? v.left + v.width + 90 : v.left - 90,
      run = Math.abs(x - b.x);
    b.exit = [x, random(140, 320), b.z + Math.sin(angle) * run * 0.5 - random(40, 260)];
    const heavy = clamp((b.scale - 21) / 11, 0, 1);
    b.wait = b.mode === 'perch' ? 0.01 + heavy * 0.07 + random(0, 0.12) : 0;
    b.mode = b.mode === 'perch' ? 'ready' : 'fly';
    if (plan.straggler < 2 && Math.random() < 0.08 && b.wait) {
      plan.straggler++;
      b.wait += random(0.2, 0.4);
    }
    b.timeLeft = b.flightTime = 0.75 + run / 1250 + random(0, 0.25);
    b.maneuver = {
      kind: plan.kind,
      angle: plan.angle,
      strength: plan.strength * 1.5 * random(0.8, 1.3),
      turn: plan.turn,
      spin: plan.spin,
      climb: plan.climb,
      phase: random(-0.35, 0.35),
      own: random(0, TAU),
      side: Math.random() < 0.5 ? -1 : 1,
      cx: plan.cx,
      cz: plan.cz,
    };
  }

  takeOff(b) {
    const m = b.maneuver,
      up = random(150, 230) * (b.exit ? 1.25 : 1) * clamp(b.flightTime / 0.7, 0.45, 1.1);
    b.mode = 'fly';
    b.vy += up;
    let push = 90,
      a = m.angle + random(-0.3, 0.3);
    if (m.kind === 'scatter') {
      a = Math.atan2(b.z - m.cz, b.x - m.cx) + random(-0.5, 0.5);
      push = 250;
    } else if (m.kind === 'swirl') {
      a = Math.atan2(b.z - m.cz, b.x - m.cx) + m.turn * 1.4;
      push = 190;
    } else if (m.kind === 'dive') {
      b.vy += 130;
      push = 40;
    }
    push *= clamp(b.flightTime / 0.7, 0.3, 1.1);
    b.vx += Math.cos(a) * push;
    b.vz += Math.sin(a) * push;
  }

  // How far to the side of its landing spot a bird aims, shrinking to nothing as it arrives.
  detour(b, left) {
    const m = b.maneuver,
      s = m.strength * left * left,
      out = [0, 0, 0];
    if (m.kind === 'sweep') {
      out[0] = Math.cos(m.angle) * s * 1.7;
      out[2] = Math.sin(m.angle) * s * 1.7;
      out[1] = s * 0.5;
    } else if (m.kind === 'swirl') {
      const a = m.angle + m.phase + m.turn * m.spin * (1 - left);
      out[0] = Math.cos(a) * s * 1.6;
      out[2] = Math.sin(a) * s * 1.8;
      out[1] = s * 0.7;
    } else if (m.kind === 'dive') {
      out[1] = s * 2.5 * m.climb;
      out[0] = Math.cos(m.own) * s * 0.35;
    } else if (m.kind === 'scatter') {
      out[0] = Math.cos(m.own) * s * 1.9;
      out[2] = Math.sin(m.own) * s * 1.9;
      out[1] = s * (0.4 + 0.6 * m.climb);
    } else if (m.kind === 'wave') {
      out[1] = s * (1.0 + 0.9 * Math.sin(left * 9 + b.x * 0.02));
      out[2] = Math.sin(left * 7 + b.x * 0.015) * s * 0.9;
    } else {
      out[0] = -Math.sin(m.angle) * m.side * s * 1.9;
      out[2] = Math.cos(m.angle) * m.side * s * 1.9;
      out[1] = s * 0.6;
    }
    return out;
  }

  step(dt) {
    this.time += dt;
    const cell = 56,
      grid = new Map(),
      birds = this.birds;
    this.inAir = 0;
    this.odd = !this.odd;
    this.watchPointer(dt);
    // Birds in the air are sorted into squares of the page, so each one only looks at its neighbors.
    for (const b of birds)
      if (b.mode === 'fly') {
        this.inAir++;
        const k = Math.floor(b.x / cell) * 4096 + Math.floor(b.z / cell),
          l = grid.get(k);
        l ? l.push(b) : grid.set(k, [b]);
      }
    this.busy = false;
    for (let i = 0; i < birds.length; i++) {
      const b = birds[i];
      b.age += dt;
      b.moving = false;
      if (b.mode === 'ready') {
        b.wait -= dt;
        if (b.wait <= 0) this.takeOff(b);
      }
      if (b.mode === 'fly') {
        this.fly(b, dt, grid, cell, (i & 1) === (this.odd ? 1 : 0));
        b.moving = true;
      } else if (b.mode === 'perch' && b.home && !b.home.visible) {
        this.soothe(b);
        const w = this.spotWorld(b.home, b.spot);
        b.x = w[0];
        b.y = w[1];
        b.z = w[2];
        b.meal = 0;
      } else if (b.mode !== 'gone') this.perch(b, dt);
      if (b.alpha !== b.alphaTarget) {
        b.alpha = clamp(b.alpha + (Math.sign(b.alphaTarget - b.alpha) * dt) / 0.22, 0, 1);
        b.moving = true;
      }
      if (b.mode === 'fade' && b.alpha <= 0) b.mode = 'gone';
      const gray = b.spot ? b.spot.gray || 0 : 0,
        doze = b.spot ? b.spot.doze || 0 : 0;
      if (b.gray !== gray) {
        b.gray = chase(b.gray, gray, 6, dt);
        b.moving = true;
      }
      if (b.doze !== doze) {
        b.doze = chase(b.doze, doze, 4, dt);
        b.moving = true;
      }
      if (b.moving || b.mode === 'gone') {
        this.changed = true;
        if (b.mode === 'fly' || b.mode === 'ready' || (b.mode === 'perch' && b.meal > 0) || b.hop || b.spot?.fly) this.busy = true;
      }
    }
    this.stepBits(dt);
    if (birds.some(b => b.mode === 'gone')) this.birds = birds.filter(b => b.mode !== 'gone');
  }

  /* Seeds, water drops and husks. A seed belongs to a control and waits to be eaten; the rest just falls. */
  addSeeds(control, places, kinds = this.theme.seed) {
    if (this.reduced) return;
    for (const [x, y, h = 0] of places) {
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      if (this.bits.length < MAX_BITS)
        this.bits.push({
          control,
          x,
          z: y / SIN_VIEW,
          y: h,
          ground: h,
          size: SEED_SIZE[kind] * random(0.9, 1.12),
          kind: BIT[kind],
          angle: random(0, TAU),
          alpha: 1,
          stretch: 1,
          drop: random(8, 24),
          age: 0,
          seed: true,
        });
    }
    this.changed = true;
  }
  clearSeeds(control) {
    for (const s of this.bits) if (s.control === control && s.seed) s.gone = true;
  }
  splash(x, y, z, count, power) {
    if (this.reduced) return;
    for (let i = 0; i < count && this.bits.length < MAX_BITS; i++) {
      const a = random(0, TAU),
        v = random(0.25, 1) * power;
      this.bits.push({
        x,
        y,
        z,
        vx: Math.cos(a) * v * 0.6,
        vy: v * random(0.8, 1.5),
        vz: Math.sin(a) * v * 0.6,
        size: random(1.0, 2.2),
        kind: BIT.drop,
        angle: 0,
        alpha: 1,
        stretch: 1,
        age: 0,
        floor: y - 2,
      });
    }
  }
  stepBits(dt) {
    const bits = this.bits;
    if (!bits.length) return;
    let gone = false;
    if (bits.some(s => !s.seed || s.drop > 0 || s.gone)) this.busy = true;
    for (const s of bits) {
      s.age += dt;
      if (s.seed) {
        if (s.drop > 0) {
          s.fall = (s.fall || 60) + 900 * dt;
          s.drop = Math.max(0, s.drop - s.fall * dt);
          this.changed = true;
        }
        if (s.gone) {
          s.alpha -= dt / 0.12;
          this.changed = true;
          if (s.alpha <= 0) s.dead = gone = true;
        } else if (s.age > 1.6 && !s.control.birds.some(b => b.mode !== 'perch' || b.meal > 0) && Math.random() < dt * 9)
          s.gone = true; // the last few are carried off
        else if (s.age > 9) s.gone = true;
      } else {
        this.changed = true;
        s.vy -= 640 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;
        const sx = s.vx,
          sy = s.vz * SIN_VIEW - s.vy * COS_VIEW;
        s.angle = Math.atan2(sy, sx);
        s.stretch = 1 + Math.min(Math.hypot(sx, sy) / 210, 2.2);
        if (s.y < s.floor || s.age > 3) {
          s.dead = gone = true;
          s.onLand?.(s);
        }
      }
    }
    if (gone) this.bits = bits.filter(s => !s.dead);
  }

  // The last part of a landing: a smooth curve from the gate to the spot that never climbs and never overshoots.
  beginDescent(b, w) {
    const T = b.sink,
      rel = [b.x - w[0], Math.max(b.y - w[1], 0), b.z - w[2]],
      v = [b.vx, b.vy, b.vz];
    const start = rel.map((p, i) =>
      i === 1 ? clamp(v[1] * T, -2.6 * p, 0) : p < 0 ? clamp(v[i] * T, 0, -2.6 * p) : clamp(v[i] * T, -2.6 * p, 0),
    );
    b.descent = { rel, start, end: [0, -0.35 * rel[1], 0], T, t: 0 };
  }
  descend(b, dt, w) {
    const d = b.descent;
    d.t = Math.min(d.t + dt, d.T);
    b.timeLeft = d.T - d.t;
    const s = d.t / d.T,
      h0 = (1 + 2 * s) * (1 - s) * (1 - s),
      h1 = s * (1 - s) * (1 - s),
      h2 = s * s * (s - 1),
      at = i => d.rel[i] * h0 + d.start[i] * h1 + d.end[i] * h2;
    const x = w[0] + at(0),
      y = w[1] + at(1),
      z = w[2] + at(2),
      k = 1 / Math.max(dt, 1e-3);
    const vx = (x - b.x) * k,
      vz = (z - b.z) * k,
      ax = (vx - b.vx) * k,
      az = (vz - b.vz) * k;
    b.x = x;
    b.z = z;
    b.y = y;
    b.vx = vx;
    b.vy = 0;
    b.vz = vz;
    return [ax, az];
  }

  fly(b, dt, grid, cell, look) {
    const steps = dt > 0.012 ? 2 : 1,
      h = dt / steps;
    let ax = 0,
      ay = 0,
      az = 0;
    // Keep clear of neighbors. Each bird looks around in every other frame.
    if (look && !b.descent) {
      let px = 0,
        py = 0,
        pz = 0,
        seen = 0;
      const gx = Math.floor(b.x / cell),
        gz = Math.floor(b.z / cell),
        room = b.scale * 1.7,
        i0 = b.x - gx * cell < cell / 2 ? -1 : 0,
        k0 = b.z - gz * cell < cell / 2 ? -1 : 0;
      for (let i = i0; i < i0 + 2; i++)
        for (let k = k0; k < k0 + 2; k++) {
          const list = grid.get((gx + i) * 4096 + gz + k);
          if (!list) continue;
          for (const o of list) {
            if (o === b) continue;
            const dx = b.x - o.x,
              dy = b.y - o.y,
              dz = b.z - o.z,
              d2 = dx * dx + dy * dy + dz * dz;
            if (d2 > room * room || d2 < 1e-4) continue;
            const d = Math.sqrt(d2),
              f = (1 - d / room) / d;
            px += dx * f;
            py += dy * f;
            pz += dz * f;
            if (++seen > 7) break;
          }
        }
      b.pushX = px;
      b.pushY = py;
      b.pushZ = pz;
    }
    const sx = b.pushX || 0,
      sy = b.pushY || 0,
      sz = b.pushZ || 0;
    const [wx, wz] = this.wind(b.x, b.z),
      landing = !!b.home && !b.aloft;
    let target,
      endX = 0,
      endY = 0,
      endZ = 0;
    const w = landing ? this.goal(b) : null,
      g = b.gate;
    if (landing) {
      target = [w[0] + g[0], w[1] + g[1], w[2] + g[2]];
      endX = -g[0] / b.sink;
      endY = (-g[1] / b.sink) * 0.8;
      endZ = -g[2] / b.sink;
    } else if (!b.aloft) {
      target = b.exit;
      endX = Math.sign(target[0] - b.x) * 620;
      endY = 40;
    }
    if (b.aloft) [ax, az] = this.circle(b, dt);
    else if (b.descent) [ax, az] = this.descend(b, dt, w);
    else
      for (let i = 0; i < steps; i++) {
        b.timeLeft -= h;
        const until = landing ? b.timeLeft - b.sink : b.timeLeft,
          whole = landing ? b.flightTime - b.sink : b.flightTime;
        const t = Math.max(until, 0.07),
          left = clamp(until / whole, 0, 1),
          o = this.detour(b, left),
          loose = ease(0.05, 0.4, until);
        // Spend the remaining time so that both the place and the speed are right on arrival.
        ax = (6 * (target[0] + o[0] - b.x - b.vx * t)) / (t * t) - (2 * (endX - b.vx)) / t;
        ay = (6 * (target[1] + o[1] - b.y - b.vy * t)) / (t * t) - (2 * (endY - b.vy)) / t;
        az = (6 * (target[2] + o[2] - b.z - b.vz * t)) / (t * t) - (2 * (endZ - b.vz)) / t;
        const a = Math.hypot(ax, ay, az),
          limit = 5200 + 9000 * (1 - loose) + Math.max(0, 0.9 - b.flightTime) * 9000;
        if (a > limit) {
          const f = limit / a;
          ax *= f;
          ay *= f;
          az *= f;
        }
        ax += (sx * 2300 + wx * 520) * loose;
        ay += sy * 2300 * loose;
        az += (sz * 2300 + wz * 520) * loose;
        const floor = landing ? w[1] + g[1] * 0.6 : b.scale * 0.35;
        if (b.y < floor && loose > 0.2) ay += (floor - b.y) * 420 - Math.min(b.vy, 0) * 14;
        b.vx += ax * h;
        b.vy += ay * h;
        b.vz += az * h;
        b.x += b.vx * h;
        b.y += b.vy * h;
        b.z += b.vz * h;
        if (until > 0) continue;
        if (!landing) break;
        // At the gate: go down from here, or keep steering until the bird is truly above its place.
        const rx = b.x - w[0],
          ry = b.y - w[1],
          rz = (b.z - w[2]) * SIN_VIEW;
        if (Math.abs(rx) < 60 && ry > g[1] * 0.4 && ry < g[1] * 2.4 && rz < 3 && rz > -60 && b.vy < 30) {
          this.beginDescent(b, w);
          break;
        }
        b.timeLeft = b.sink;
      }
    if (!landing && !b.aloft) {
      const v = this.view,
        py = b.z * SIN_VIEW - b.y * COS_VIEW,
        m = 70;
      if (b.x < v.left - m || b.x > v.left + v.width + m || py < v.top - m || py > v.top + v.height + m) {
        b.mode = 'gone';
        return;
      }
      if (b.timeLeft <= 0) {
        b.timeLeft = 0.4;
        b.exit = [b.x + Math.sign(b.vx || 1) * 500, b.y + 40, b.z];
      }
    } else if (landing && b.descent && b.timeLeft <= 0) {
      b.mode = 'perch';
      b.descent = null;
      b.vx = b.vy = b.vz = 0;
      b.move = '';
      b.rest = random(1.5, 12);
      b.stance = 0;
      b.lastSpotHeight = b.spot.h || 0;
      b.y = w[1];
      b.headYawSpeed = b.headPitchSpeed = 0;
      b.lookYaw = random(-0.6, 0.6);
      b.lookPitch = 0;
      b.stepX = b.stepZ = 0;
      if (!b.beside) this.beginMeal(b);
    }
    // Legs reach for the perch and then give a little: the body settles down once and does not spring back.
    b.stretch = follow(b.stretch, b.descent ? 0.1 : 0, 14, dt);
    // Attitude: nose along the path, banked into the turn, reared up to brake.
    const speed = Math.hypot(b.vx, b.vz),
      arriving = landing ? 1 - ease(0.1, 0.3, b.timeLeft) : 0,
      heading = speed > 25 ? Math.atan2(b.vx, b.vz) : b.yaw;
    const wantYaw = landing && b.timeLeft < 0.16 ? b.spot.yaw || 0 : heading;
    b.yaw = wrapAngle(b.yaw + wrapAngle(wantYaw - b.yaw) * (1 - Math.exp(-dt * (speed > 200 ? 16 : 11))));
    const sideways = ax * Math.cos(b.yaw) - az * Math.sin(b.yaw);
    b.roll = follow(b.roll, clamp(-sideways / 1500, -1.15, 1.15) * (1 - arriving), 11, dt);
    b.pitch = follow(b.pitch, mix(clamp(Math.atan2(b.vy, speed + 60) * 0.75 + 0.12, -0.95, 0.95), 0.98, arriving), 15, dt);
    b.flare = follow(b.flare, arriving, 22, dt);
    // Beat hard when climbing or braking, glide when there is speed to spare.
    const age = b.flightTime - b.timeLeft,
      effort = clamp(0.62 + b.vy / 260 + (age < 0.25 ? 0.5 : 0) + arriving * 0.6, 0, 1.15),
      canGlide = age > 0.3 && b.timeLeft > 0.32 && b.vy < 60;
    b.glide = follow(
      b.glide,
      canGlide && Math.sin(this.time * (b.scale > 28 ? 3.1 : 5.5) + b.seed) > (b.scale > 28 ? 0.0 : 0.25) ? 1 : 0,
      14,
      dt,
    );
    b.beatSize = follow(b.beatSize, mix(0.55 + 0.5 * effort, 0.05, b.glide), 16, dt);
    b.beatPhase += TAU * b.info.beat * (0.78 + 0.45 * effort) * dt;
    const bound = b.scale > 28 ? 0 : b.glide * 0.35;
    b.fold = follow(b.fold, Math.max(bound, 0), 22, dt);
    b.legs = follow(b.legs, landing && b.timeLeft < 0.26 ? -1 : 1, 18, dt);
    b.tail = follow(b.tail, 0.14 + 0.62 * arriving + Math.abs(b.roll) * 0.22 + (age < 0.2 ? 0.3 : 0), 14, dt);
    b.tailPitch = follow(b.tailPitch, -0.1 - 0.5 * arriving, 12, dt);
    b.headYaw = follow(b.headYaw, clamp(-b.roll * 0.35, -0.5, 0.5), 10, dt);
    b.headPitch = follow(b.headPitch, -0.08 - 0.25 * arriving, 10, dt);
    b.neck = follow(b.neck, 0, 12, dt);
    b.puff = follow(b.puff, 0.92, 10, dt);
    b.tuck = follow(b.tuck, 0, 14, dt);
    b.blink = 0;
    b.flutter = 0;
    b.peek = 0;
    b.hop = 0;
    b.crest = follow(b.crest, b.info.crest * mix(0.45, 1, arriving), 8, dt);
  }

  /* A settled bird stands perfectly still. Now and then it makes one slow, separate move, and only a few birds
     of a control move at the same time. Nothing here depends on its own neighbors or on per-frame chance. */
  perch(b, dt) {
    const spot = b.spot || {},
      flying = spot.fly ? 1 : 0,
      still = this.reduced;
    if (b.home && b.spot && b.mode === 'perch') this.stay(b, spot, dt);
    const gray = spot.gray || 0,
      asleep = Math.max(gray, spot.doze || 0),
      nods = spot.doze && b.seed % 5 < 1.5,
      tucked = spot.tuck || (spot.doze && !nods ? 1 : 0),
      drowsy = asleep || tucked;

    // What the bird wants to look like. Everything below only changes these goals.
    const upright = spot.pitch ?? b.info.pitch;
    let pitch = upright,
      roll = 0,
      fold = 1,
      puff = 1.04,
      tail = 0.07,
      tailPitch = b.info.tailUp,
      headYaw = b.lookYaw,
      headPitch = b.lookPitch,
      headSpeed = 8.5,
      stretch = 0,
      yaw = (spot.yaw || 0) + b.stance,
      bodyRate = 9;

    // Seed first. A bird that is called away stops eating at once.
    const eating = b.meal > 0 && b.mode === 'perch' && !drowsy && !still ? this.dine(b, dt) : 0;
    if (eating === 1) {
      const down = b.peckDown;
      pitch = mix(upright * 0.8, spot.pitch ? -0.12 : -0.6, down);
      headPitch = mix(-0.25, spot.pitch ? -1.3 : -1.05, down);
      headYaw = 0;
      headSpeed = 22;
      tailPitch += 0.14 * down;
      bodyRate = 20;
      yaw = b.peckYaw;
    } else if (eating === 2) {
      headPitch = b.swallow - b.mealPause < 0.32 ? 0.38 : b.lookPitch;
      headYaw = b.swallow - b.mealPause < 0.25 ? 0 : b.lookYaw;
      headSpeed = 12;
    } else {
      if (!flying && !still) this.idle(b, dt, drowsy, spot);
      const p = b.move ? clamp(b.moveTime / b.moveLength, 0, 1) : 0,
        swell = Math.sin(p * Math.PI) ** 2,
        hold = ease(0, 0.22, p) * (1 - ease(0.78, 1, p));
      if (b.move === 'preen') {
        headYaw = mix(headYaw, b.moveSide * 2.2, hold);
        headPitch = mix(headPitch, -0.5 + 0.13 * Math.cos(p * TAU * 3), hold);
        headSpeed = 7.5;
        fold = 1 - 0.06 * hold;
        puff += 0.05 * hold;
      } else if (b.move === 'fluff') {
        puff += 0.15 * swell;
        tail += 0.18 * swell;
        fold = 1 - 0.08 * swell;
      } else if (b.move === 'stretch') {
        fold = 1 - 0.4 * swell;
        pitch -= 0.22 * swell;
        tail += 0.28 * swell;
      } else if (b.move === 'snack') {
        const dip = hold * (0.5 - 0.5 * Math.cos(p * TAU * 3));
        pitch = mix(upright, -0.35, dip);
        headPitch = -0.85 * dip;
        headYaw = 0;
        headSpeed = 14;
        bodyRate = 12;
      } else if (b.move === 'flick') tailPitch += 0.26 * swell;
      else if (b.move === 'sip') {
        const dip = ease(0.02, 0.2, p) * (1 - ease(0.34, 0.5, p)),
          back = ease(0.45, 0.62, p) * (1 - ease(0.85, 1, p));
        pitch = upright - (upright + 0.62) * dip + 0.12 * back;
        headPitch = -0.95 * dip + 0.75 * back;
        headYaw = 0;
        headSpeed = 16;
      } else if (b.move === 'bathe') {
        const wash = hold * (0.5 + 0.5 * Math.cos(p * TAU * 3 + Math.PI));
        pitch = upright - 0.75 * hold;
        headPitch = -0.5 * wash;
        fold = 1 - 0.5 * hold;
        puff += 0.12 * hold;
        stretch = -0.3 * hold;
        b.beatPhase += TAU * 5.5 * dt;
        roll = 0.1 * hold * Math.sin(p * TAU * 5);
      } else if (b.move === 'shake') {
        roll = 0.22 * hold * Math.sin(b.moveTime * 44);
        puff += 0.18 * hold;
        fold = 1 - 0.2 * hold;
        bodyRate = 40;
      }
      const peeking = b.move === 'peek' ? hold : 0;
      if (b.peek !== peeking) {
        b.peek = chase(b.peek, peeking, 18, dt);
        b.moving = true;
      }
      if (spot.look) {
        headYaw = clamp(wrapAngle(-yaw) + b.lookYaw * 0.15, -1.6, 1.6);
        headPitch = 0.4;
      }
      if (asleep) {
        const slim = b.info.long > 1;
        headYaw = Math.sin(b.seed * 7) * 0.5;
        headPitch = (slim ? -0.3 : -0.55) + 0.25 * b.peek;
        pitch = slim ? 0.72 : pitch - 0.12;
        headSpeed = 6;
      }
      if (drowsy)
        puff =
          1.13 +
          (b.move === 'fluff' ? 0.1 * swell : 0) +
          (asleep && !still && this.breath ? 0.03 * Math.sin(this.time * (1.5 + (b.seed % 1) * 0.3) + b.seed) : 0);
    }
    if (b.tuck !== tucked) {
      b.tuck = chase(b.tuck, tucked, 7, dt);
      b.moving = true;
    }
    if (b.tuck > 0) {
      const side = b.seed % 2 < 1 ? 1 : -1;
      headYaw = mix(headYaw, side * 2.75, b.tuck);
      headPitch = mix(headPitch, -0.35, b.tuck);
      pitch = mix(pitch, spot.pitch ?? 0.35, b.tuck);
    }
    if (b.mode === 'ready') {
      pitch -= 0.25;
      stretch = -0.16;
      fold = 0.8;
      puff = 0.96;
      bodyRate = 20;
    }

    const flap = Math.max(b.flutter, flying);
    if (flap > 0.02) {
      b.beatPhase += TAU * b.info.beat * 1.15 * dt;
      b.beatSize = follow(b.beatSize, flying ? 0.95 : 0.8, 10, dt);
      fold = Math.min(fold, 1 - (1 - (1 - flap) ** 2));
      b.moving = true;
    } else if (b.move === 'bathe') {
      b.beatSize = 0.55;
      b.moving = true;
    }
    if (flying) pitch = 0.35;

    // Go there, and stop exactly there.
    const go = (key, target, rate) => {
      if (b[key] !== target) {
        const v = b[key];
        b[key] = chase(v, target, rate, dt);
        if (Math.abs(b[key] - v) > 1e-5) b.moving = true;
      }
    };
    go('fold', fold, flying ? 20 : 13);
    go('flare', flying ? 0.35 : 0, 9);
    go('legs', flying ? -0.8 : 0, 20);
    go('stretch', stretch, b.mode === 'ready' ? 20 : 11);
    go('tail', tail + 0.4 * flap, 14);
    go('tailPitch', tailPitch, 13);
    go('puff', puff, 14);
    go('neck', Math.max(asleep * (b.info.long > 1 ? 0.45 : 0.8), b.tuck, 0.25), 9);
    go('pitch', pitch, bodyRate);
    go('roll', roll, bodyRate * 1.6);
    go('crest', b.info.crest * (drowsy ? 0.6 : 1), 6);
    const turn = wrapAngle(yaw - b.yaw);
    if (Math.abs(turn) > 0.002) {
      b.yaw = wrapAngle(b.yaw + turn * (1 - Math.exp(-dt * (eating === 1 ? 14 : 8))));
      b.moving = true;
    } else b.yaw = wrapAngle(yaw);
    reach(b, 'headYaw', clamp(headYaw, -2.8, 2.8), headSpeed, dt);
    reach(b, 'headPitch', headPitch, headSpeed, dt);
    const shut = asleep > 0.5 || b.tuck > 0.5 || (b.blinkTime > 0 && !still) ? 1 : 0;
    b.blinkTime = Math.max(0, (b.blinkTime || 0) - dt);
    if (b.blink !== shut) {
      b.blink = shut;
      b.moving = true;
    }
  }

  // Keep the bird on its spot: ride along with a moving control, walk after a spot that shifts, fly if it is far.
  stay(b, spot, dt) {
    const w = this.goal(b),
      dx = w[0] + (b.stepX || 0) - b.x,
      dz = w[2] + (b.stepZ || 0) - b.z,
      d = Math.hypot(dx, dz);
    if (spot.glue) {
      if (d > 0.01 || b.y !== w[1]) {
        b.x += dx;
        b.z += dz;
        b.y = w[1];
        b.moving = true;
      }
    } else if (d > (spot.reach || 30)) return this.send(b, this.planFlight(this.chooseKind(''), b.home, { reach: 40 }), { quick: 1 });
    else if (d > 0.02) {
      // little steps along the branch
      const go = Math.min(d, (26 + d * 7) * dt);
      b.x += (dx / d) * go;
      b.z += (dz / d) * go;
      b.moving = true;
      if (d > 4) {
        b.walk += go;
        b.hop = Math.abs(Math.sin((b.walk / b.scale) * 5.2)) * b.scale * 0.05;
      } else b.hop *= 0.8;
    } else if (b.hop) {
      b.hop = b.hop < 0.05 ? 0 : b.hop * 0.7;
      b.moving = true;
    }
    if (!spot.glue && b.y !== w[1]) {
      b.y = Math.abs(b.y - w[1]) < 0.02 ? w[1] : follow(b.y, w[1], 26, dt);
      b.moving = true;
    }
    const height = spot.h || 0,
      rise = (height - b.lastSpotHeight) / Math.max(dt, 1e-3);
    b.lastSpotHeight = height;
    b.spotSpeed = Math.abs(rise) + Math.abs(b.spotSpeed) < 0.5 ? 0 : follow(b.spotSpeed, rise, 14, dt);
    const want = spot.fly ? 1 : clamp((Math.abs(b.spotSpeed) - 70) / 120, 0, 0.7);
    b.flutter = want === 0 && b.flutter < 0.01 ? 0 : follow(b.flutter, want, 12, dt);
  }

  /* A meal. Each bird has its own rhythm: a few pecks, head up to swallow and look around, perhaps a small step,
     then a few more pecks. The seed of a control lasts as long as its meal: seeds go one at a time, paced over
     control.meal.length seconds, and a few late birds finish the last ones. */
  beginMeal(b, delay = random(0, 0.12)) {
    const meal = b.home.meal;
    if (!meal || !b.home.feeds || this.reduced) {
      b.meal = 0;
      return;
    }
    meal.start ??= this.time;
    const end = meal.start + meal.length;
    b.late = Math.random() < 0.25;
    b.meal = 1;
    b.mealEnd = Math.max(this.time + Math.min(1.1, meal.length), end + (b.late ? random(0.1, 0.6) : random(-0.28, 0.02) * meal.length));
    b.pecks = Math.floor(random(2, 5));
    b.peckLength = random(0.28, 0.4);
    b.peckTime = -delay;
    b.peckGoal = null;
    b.mealPause = 0;
    b.peckDown = 0;
    b.pecked = false;
  }
  endMeal(b) {
    b.meal = 0;
    b.peckDown = 0;
    b.peckGoal = null;
    b.mealPause = 0;
    b.stepX = b.stepZ = 0;
    b.stance = 0;
    b.rest = random(1.5, 10);
  }
  // Returns 1 while the head is busy with the seed, 2 while the bird looks up.
  dine(b, dt) {
    const c = b.home,
      meal = c.meal;
    b.moving = true;
    if (!c.feeds) {
      this.endMeal(b);
      return 0;
    }
    if (b.mealPause > 0) {
      b.mealPause -= dt;
      if (b.mealPause > 0) return 2;
      if (this.time > b.mealEnd || !c.feeds) {
        this.endMeal(b);
        return 0;
      }
      b.pecks = Math.floor(random(2, 5));
      b.peckLength = random(0.28, 0.4);
      b.peckTime = 0;
      b.peckGoal = null;
    }
    if (!b.peckGoal) {
      b.peckGoal = this.nextSeed(b);
      if (!b.peckGoal) {
        this.endMeal(b);
        return 0;
      }
      const s = b.peckGoal,
        dx = c.x + s.x - b.x,
        dz = c.y / SIN_VIEW + s.z - b.z,
        base = b.spot.yaw || 0,
        most = b.spot.pitch ? 0.18 : b.info.long > 1 ? 0.45 : 0.75;
      b.peckYaw = Math.hypot(dx, dz) < 4 ? base + b.stance : base + clamp(wrapAngle(Math.atan2(dx, dz) - base), -most, most); // turn toward it, but keep the shape readable
    }
    b.peckTime += dt;
    const p = b.peckTime / b.peckLength;
    b.peckDown = p < 0 ? 0 : ease(0, 0.38, p) * (1 - ease(0.58, 1, p));
    if (p > 0.45 && !b.pecked) {
      b.pecked = true;
      const s = b.peckGoal,
        due = (meal.total * (this.time - meal.start)) / meal.length;
      if (!s.gone && meal.eaten < due) {
        s.gone = true;
        meal.eaten++;
        if (Math.random() < 0.4 && s.kind !== BIT.millet)
          this.bits.push({
            x: c.x + s.x,
            y: s.y + 2,
            z: c.y / SIN_VIEW + s.z,
            vx: random(-40, 40),
            vy: random(50, 110),
            vz: random(-30, 30),
            size: 1.7,
            kind: BIT.husk,
            angle: 0,
            alpha: 1,
            stretch: 1,
            age: 0,
            floor: s.y - 1,
          });
      }
    }
    if (p < 1) return 1;
    b.peckTime = 0;
    b.pecked = false;
    b.peckGoal = null;
    b.peckLength = random(0.28, 0.4);
    if (--b.pecks > 0 && this.time < b.mealEnd + 0.3) return 1;
    // Head up: swallow, glance somewhere else, and now and then shift a little.
    b.mealPause = random(0.45, 0.95) * Math.min(1, meal.length / 2);
    b.swallow = b.mealPause;
    b.lookYaw = clamp((Math.random() < 0.5 ? -1 : 1) * random(0.25, 0.95), -1, 1);
    b.lookPitch = random(0, 0.15);
    if (Math.random() < 0.5) {
      b.stance = random(-0.28, 0.28);
      if (!b.spot.glue) {
        b.stepX = random(-0.1, 0.1) * b.scale;
        b.stepZ = random(-0.07, 0.07) * b.scale;
      }
    }
    return 2;
  }
  // Any seed within reach, a different one for each peck, preferably one nobody else is after.
  nextSeed(b) {
    if (b.home.seedFor) return b.home.seedFor(b);
    let best = null,
      least = 1e9;
    const reach = b.scale * 1.55;
    for (const s of this.bits) {
      if (!s.seed || s.gone || s.control !== b.home) continue;
      const d = Math.hypot(s.control.x + s.x - b.x, (s.control.y / SIN_VIEW + s.z - b.z) * 0.8);
      if (d > reach) continue;
      const score = d * random(0.6, 1.4) + (s.wanted && s.wanted !== b && s.wanted.peckGoal === s ? reach * 0.5 : 0);
      if (score < least) {
        best = s;
        least = score;
      }
    }
    if (best) best.wanted = b;
    return best;
  }

  start(b, move, length) {
    b.move = move;
    b.moveTime = 0;
    b.moveLength = length;
    b.moveSide = Math.random() < 0.5 ? -1 : 1;
  }
  idle(b, dt, drowsy, spot) {
    if (b.move) {
      b.moving = true;
      b.moveTime += dt;
      if (b.moveTime >= b.moveLength) b.move = '';
    }
    // The pointer is interesting: birds near it turn their head once, keep looking, and turn again only when it has moved on.
    const p = this.pointer;
    if (!drowsy && !spot.look && (b.glanceTimer -= dt) < 0) {
      const mx = p.x - b.x,
        my = p.y - (b.z * SIN_VIEW - b.y * COS_VIEW),
        near = mx * mx + my * my;
      b.glanceTimer = random(0.7, 2.2) * this.pace;
      if (near < 170 * 170 && near > 64 && this.time - p.moved < 5) {
        const way = wrapAngle(Math.atan2(mx, my / SIN_VIEW) - b.yaw);
        if (Math.abs(way) < 2.0) {
          const goal = b.lookYaw + clamp(clamp(way, -1.5, 1.5) - b.lookYaw, -1.2, 1.2),
            c = b.home;
          if (Math.abs(goal - b.lookYaw) > 0.3 && c && this.time - (c.glancedAt || 0) < 0.16) b.glanceTimer = random(0.1, 0.5);
          else if (Math.abs(goal - b.lookYaw) > 0.3) {
            if (c) c.glancedAt = this.time;
            b.lookYaw = goal;
            b.lookPitch = 0.08;
            if (b.move === 'preen') b.move = '';
            b.watching = true;
          }
        }
      } else if (b.watching) {
        b.watching = false;
        b.lookYaw = random(-0.6, 0.6);
        b.lookPitch = 0;
      }
    }
    if (b.move || (b.rest -= dt) > 0) return;
    if (this.pace > 1 && this.time % 6 > 2.2) return; // nobody has touched the page for a while: long quiet pauses
    const c = b.home,
      busy = c ? c.birds.reduce((n, o) => n + (o.move && o.move !== 'shake' ? 1 : 0), 0) : 0;
    if (c && busy >= Math.max(1, Math.round(c.birds.length * 0.12))) {
      b.rest = random(0.6, 3);
      return;
    }
    const r = Math.random();
    b.rest = random(7, 22) * this.pace;
    if (Math.random() < 0.5) b.blinkTime = 0.13;
    if (spot.wet) {
      b.rest = random(1.4, 4.5);
      return this.start(b, spot.wet, spot.wet === 'sip' ? random(1.3, 1.7) : random(1.2, 1.6));
    }
    if (spot.snack && r < 0.6) {
      b.rest = random(4, 9) * this.pace;
      return this.start(b, 'snack', random(1.5, 2));
    }
    if (drowsy)
      return r < 0.35
        ? this.start(b, 'fluff', random(1.2, 1.7))
        : r < 0.75
          ? this.start(b, 'peek', random(1.4, 2.4))
          : (b.stance = random(-0.25, 0.25));
    if (r < 0.46) {
      b.lookYaw = clamp(b.lookYaw + (Math.random() < 0.5 ? -1 : 1) * random(0.4, 1.1), -1.1, 1.1);
      b.lookPitch = random(-0.12, 0.2);
    } else if (r < 0.6) b.stance = random(-0.35, 0.35);
    else if (r < 0.76) this.start(b, 'preen', random(1.8, 2.8));
    else if (r < 0.88) this.start(b, 'fluff', random(1.0, 1.5));
    else if (r < 0.94) this.start(b, 'stretch', random(1.1, 1.5));
    else this.start(b, 'flick', 0.7);
  }
}

export { Flock, MAX_BIRDS, MAX_BITS, MAX_GRAINS, TAU, ease, follow, random, wrapAngle };
