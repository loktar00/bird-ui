/* ---- A title: written on the ground with seed, then spelled by the birds that come to eat it ---- */

import { SEED_SIZE, clamp, mix } from './themes.js';
import { BIT, SIN_VIEW } from './shaders.js';
import { MAX_GRAINS, TAU, ease, random } from './flock.js';
import { Control, jitter, make } from './controls.js';

// Capital letters as single strokes on a field 100 units high: width, then one path for each stroke.
const LETTERS = {
  A: [84, 'M0,100L42,0L84,100', 'M16,66H68'],
  B: [66, 'M0,0V100', 'M0,0H38a23.5,23.5 0 0 1 0,47H0', 'M38,47a26.5,26.5 0 0 1 0,53H0'],
  C: [84, 'M82,22A48,50 0 1 0 82,78'],
  D: [78, 'M0,0V100', 'M0,0H30a48,50 0 0 1 0,100H0'],
  E: [60, 'M60,0H0V100H60', 'M0,49H52'],
  F: [58, 'M58,0H0V100', 'M0,49H50'],
  G: [90, 'M84,20A48,50 0 1 0 88,60H54'],
  H: [76, 'M0,0V100', 'M76,0V100', 'M0,49H76'],
  I: [0, 'M0,0V100'],
  J: [50, 'M50,0V70a25,30 0 0 1 -50,0'],
  K: [72, 'M0,0V100', 'M70,0L0,62', 'M26,40L72,100'],
  L: [56, 'M0,0V100H56'],
  M: [96, 'M0,100V0L48,70L96,0V100'],
  N: [78, 'M0,100V0L78,100V0'],
  O: [96, 'M48,0a48,50 0 1 1 0,100a48,50 0 1 1 0,-100'],
  P: [64, 'M0,100V0H36a28,28 0 0 1 0,56H0'],
  Q: [96, 'M48,0a48,50 0 1 1 0,100a48,50 0 1 1 0,-100', 'M60,68L94,104'],
  R: [68, 'M0,100V0H38a27,27 0 0 1 0,54H0', 'M34,54L68,100'],
  S: [66, 'M62,16C52,-6 4,-6 4,25C4,58 64,42 64,74C64,106 8,106 0,80'],
  T: [76, 'M0,0H76', 'M38,0V100'],
  U: [74, 'M0,0V63a37,37 0 0 0 74,0V0'],
  V: [84, 'M0,0L42,100L84,0'],
  W: [116, 'M0,0L30,100L58,20L86,100L116,0'],
  X: [78, 'M0,0L78,100', 'M78,0L0,100'],
  Y: [78, 'M0,0L39,52L78,0', 'M39,52V100'],
  Z: [72, 'M0,0H72L0,100H72'],
  0: [72, 'M36,0a36,50 0 1 1 0,100a36,50 0 1 1 0,-100'],
  1: [28, 'M0,20L28,0V100'],
  2: [66, 'M2,26C4,-8 64,-10 64,28C64,52 20,74 0,100H66'],
  3: [66, 'M2,12C20,-8 60,-2 60,24C60,44 40,48 26,48', 'M26,48C44,48 66,54 66,74C66,104 16,108 0,84'],
  4: [74, 'M54,100V0L0,70H74'],
  5: [64, 'M58,0H10L5,44C24,30 64,36 64,68C64,104 14,108 0,84'],
  6: [68, 'M56,2C20,20 0,48 2,70a33,31 0 1 0 2,-12'],
  7: [66, 'M0,0H66L22,100'],
  8: [66, 'M33,47a26,23.5 0 1 1 .1,0', 'M33,47a32,26.5 0 1 0 .1,0'],
  9: [68, 'M12,98C48,80 68,52 66,30a33,31 0 1 0 -2,12'],
};
const LETTER_GAP = 36,
  WORD_GAP = 62,
  LINE_GAP = 44;

// The points of a stroke, asked from the browser once.
const traced = new Map();
function traceStroke(d) {
  if (!traced.has(d)) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    const whole = path.getTotalLength(),
      fine = Math.max(8, Math.ceil(whole / 2));
    traced.set(
      d,
      Array.from({ length: fine + 1 }, (_, i) => path.getPointAtLength((whole * i) / fine)),
    );
  }
  return traced.get(d);
}
// Walks along a stroke at an even pace. Every step has its place and the direction across the stroke.
function walkStroke(d, kx, ky, pace) {
  const dots = traceStroke(d).map(p => [p.x * kx, p.y * ky]);
  const lengths = [0];
  for (let i = 1; i < dots.length; i++) lengths.push(lengths[i - 1] + Math.hypot(dots[i][0] - dots[i - 1][0], dots[i][1] - dots[i - 1][1]));
  const total = lengths[lengths.length - 1],
    count = Math.max(1, Math.round(total / pace)),
    steps = [];
  for (let n = 0, i = 1; n <= count; n++) {
    const at = (total * n) / count;
    while (i < dots.length - 1 && lengths[i] < at) i++;
    const a = dots[i - 1],
      b = dots[i],
      length = lengths[i] - lengths[i - 1] || 1,
      t = clamp((at - lengths[i - 1]) / length, 0, 1);
    steps.push({ x: mix(a[0], b[0], t), y: mix(a[1], b[1], t), acrossX: -(b[1] - a[1]) / length, acrossY: (b[0] - a[0]) / length });
  }
  return steps;
}

/* data-birds="title" on a heading. The text stays in the page for search engines and screen readers.
   data-height is the largest height of the letters. The event "throwseed" throws new seed. */
class Title extends Control {
  constructor(kit, el) {
    super(kit, el, 600, 300);
    this.host.classList.add('bird-title');
    this.text = el.textContent.trim().toUpperCase();
    this.grains = [];
    this.larders = new Map();
    this.phase = 'waiting';
    this.clock = 0;
    this.invited = 0;
    this.width = this.fit();
    this.size();
    this.reshape();
    kit.flock.heaps.push(this);
    this.on(el, 'throwseed', () => this.throwSeed());
  }
  retire() {
    const heaps = this.kit.flock.heaps;
    heaps.splice(heaps.indexOf(this), 1);
    super.retire();
  }

  // In small letters the birds are smaller too, or they would fill the holes of the letters.
  get shrink() {
    return clamp((this.kx * 66) / (this.kit.flock.theme.room * 5.5), 0.42, 1);
  }
  // The word keeps all of its birds until the lowest quality step.
  get thrift() {
    return this.kit.quality < 2 ? this.kit.thrift : 1;
  }
  get unit() {
    return this.kit.flock.theme.room * this.thrift * this.shrink;
  }
  settle(spots, options) {
    super.settle(spots, options);
    for (const b of this.birds) b.scale = b.info.pixels * b.sizeFactor * this.shrink;
  }

  // As large as the space allows. Narrow pages get one word per line, and taller letters.
  fit() {
    const room = Math.max(240, this.host.parentNode.clientWidth),
      words = this.text.split(/\s+/),
      lines = room < 760 ? words : [words.join(' ')],
      widths = lines.map(line => this.measureLine(line)),
      margin = room < 760 ? 58 : 60,
      most = (+this.el.dataset.height || 300) / 100;
    this.kx = Math.min((room - margin) / Math.max(...widths), most);
    this.ky = Math.min(this.kx * (room < 760 ? 1.45 : 1), most);
    this.rows = lines.map((line, i) => ({ line, width: widths[i] * this.kx }));
    this.height = Math.round(lines.length * 100 * this.ky + (lines.length - 1) * LINE_GAP + 60);
    return room;
  }
  measureLine(line) {
    let width = 0,
      before = false;
    for (const c of line) {
      if (c === ' ') width += WORD_GAP - LETTER_GAP;
      else if (LETTERS[c]) {
        width += LETTERS[c][0] + (before ? LETTER_GAP : 0);
        before = true;
      }
    }
    return width;
  }
  eachStroke(run) {
    let index = 0;
    this.rows.forEach(({ line, width }, row) => {
      let x = (this.width - width) / 2;
      const y = 36 + row * (100 * this.ky + LINE_GAP);
      for (const c of line) {
        if (c === ' ') x += (WORD_GAP - LETTER_GAP) * this.kx;
        if (!LETTERS[c]) continue;
        const [wide, ...strokes] = LETTERS[c];
        strokes.forEach((d, i) => run(d, x, y, index, i));
        x += (wide + LETTER_GAP) * this.kx;
        index++;
      }
    });
    return index;
  }
  // Birds stand along the strokes, a little to the left and right of them in turn.
  reshape(sameSize = false) {
    this.size();
    const share = this.places ? this.invited / Math.max(this.places.length, 1) : 0;
    const unit = this.unit,
      pace = this.gap(this.kit.flock.theme.room > 28 ? 0.42 : 0.47),
      aside = Math.min(unit * 0.38, this.kx * 7),
      least = pace * 0.8,
      places = [];
    this.letters = this.eachStroke((d, x0, y0, letter, stroke) =>
      walkStroke(d, this.kx, this.ky, pace).forEach((s, i) => {
        const side = i % 2 ? aside : -aside,
          x = x0 + s.x + s.acrossX * side,
          y = y0 + s.y + s.acrossY * side + unit * 0.42;
        if (places.some(p => Math.hypot(p.x - x, p.y - y) < least)) return;
        places.push(this.spot(`${letter}.${stroke}.${i}`, x, y, { reach: 60 }));
      }),
    );
    // Moonlight on the ground, so that black birds stand out on a dark page. It is only visible in such themes.
    let strokes = '';
    this.eachStroke((d, x, y) => (strokes += `<path d="${d}" transform="translate(${x},${y})scale(${this.kx},${this.ky})"/>`));
    this.light ??= this.host.insertBefore(make('span', 'bird-title-light'), this.el);
    this.light.innerHTML = `<svg width="${this.width}" height="${this.height}" aria-hidden="true" stroke-width="${clamp(this.kx * 14, 14, 44)}">${strokes}</svg>`;
    // They come in from one end of the word to the other, but not in a strict line.
    places.forEach((s, i) => (s.turn = s.x + jitter(i * 3 + 1) * this.width * 0.16));
    this.places = places.sort((a, b) => a.turn - b.turn);
    this.laidFor = this.kit.themeName + this.thrift;
    this.larders.clear();
    if (this.phase !== 'waiting' && !sameSize) {
      this.clearGround();
      this.phase = 'spelled';
    }
    this.invited = this.phase === 'spelled' ? this.places.length : Math.round(share * this.places.length);
  }

  clearGround() {
    this.grains = [];
    this.larders.clear();
    this.feeds = false;
    this.meal = { start: null, length: 1, total: 0, eaten: 0 };
    this.kit.flock.changed = true;
  }

  /* Handfuls of seed, thrown from beyond the lower edge of the window, one after the other along the word.
     Every grain knows where it will lie: it flies, touches the ground nearby and rolls into its place. */
  throwSeed() {
    const flock = this.kit.flock,
      kinds = flock.theme.seed;
    if (flock.reduced || this.phase === 'thrown') return;
    this.clearGround();
    const wide = clamp(this.kx * 13, 15, 40),
      targets = [];
    let pace = 5.7;
    const strokes = [];
    this.eachStroke((d, x, y) => strokes.push([d, x, y]));
    for (;;) {
      targets.length = 0;
      const rows = Math.max(2, Math.round(wide / pace));
      for (const [d, x0, y0] of strokes)
        for (const s of walkStroke(d, this.kx, this.ky, pace))
          for (let r = 0; r < rows; r++) {
            const off = ((r + 0.5) / rows - 0.5) * wide + random(-0.3, 0.3) * pace,
              slip = random(-0.4, 0.4) * pace;
            targets.push([x0 + s.x + s.acrossX * off + s.acrossY * slip, y0 + s.y + s.acrossY * off - s.acrossX * slip]);
          }
      if (targets.length < MAX_GRAINS - 200) break;
      pace *= 1.08;
    }
    const hands = Math.max(3, Math.round(this.width / 190)),
      view = flock.view,
      below = view.top + view.height - this.y + 90;
    const throws = Array.from({ length: hands }, (_, i) => ({
      x: ((i + 0.5) / hands) * this.width + (i % 2 ? 1 : -1) * random(180, 420),
      at: 0.05 + i * 0.15 + random(0, 0.06),
      flight: random(0.62, 0.8),
    }));
    this.landed = 0;
    this.touch = [];
    for (let [x, y] of targets) {
      // A few grains always roll too far.
      if (Math.random() < 0.035) {
        x += random(-34, 34);
        y += random(-26, 26);
      }
      const hand = clamp(Math.floor((x / this.width) * hands + random(-0.55, 0.55)), 0, hands - 1),
        from = throws[hand],
        kind = kinds[Math.floor(Math.random() * kinds.length)],
        flight = from.flight * random(0.86, 1.12),
        roll = random(0.35, 0.85),
        way = Math.atan2(y - below, x - from.x) + random(-0.5, 0.5),
        run = random(8, 58);
      this.grains.push({
        x,
        z: y / SIN_VIEW,
        y: 0,
        toX: x,
        toZ: y / SIN_VIEW,
        fromX: from.x + random(-26, 26),
        fromZ: (below + random(-20, 20)) / SIN_VIEW,
        touchX: x - Math.cos(way) * run,
        touchZ: (y - Math.sin(way) * run) / SIN_VIEW,
        start: from.at + random(0, 0.09),
        flight,
        roll,
        arc: random(150, 260),
        hop: random(2, 13),
        spin: random(-14, 14),
        turn: random(0, TAU),
        angle: 0,
        size: SEED_SIZE[kind] * random(1.15, 1.45),
        kind: BIT[kind],
        alpha: 0,
        gone: false,
      });
      this.touch[hand] = from.at + flight;
      this.landed = Math.max(this.landed, from.at + 0.09 + flight + roll);
    }
    this.moving = true;
    this.feeds = true;
    this.meal = { start: null, length: 8.5, total: this.grains.length, eaten: 0 };
    this.clock = 0;
    this.phase = 'thrown';
    // Birds that stand there already jump up when the seed comes flying, and come back once it lies still.
    for (const b of this.birds) {
      const hand = clamp(Math.floor((b.spot.x / this.width) * hands), 0, hands - 1);
      b.leaveAt = (this.touch[hand] ?? 0.5) - random(0.05, 0.4);
    }
  }
  riseFrom(b) {
    const flock = this.kit.flock,
      p = flock.pointer,
      side = Math.random() < 0.5 ? -1 : 1;
    b.meal = 0;
    b.scare = { since: 0, calm: this.landed - this.clock - 0.35 + random(0, 1.1) };
    b.boldUntil = 0;
    b.aloft = {
      x: b.x + side * random(20, 110),
      y: random(80, 200),
      z: b.z + random(-90, 60),
      radius: random(30, 80),
      turn: side * random(1.8, 3),
      angle: random(0, TAU),
    };
    flock.send(b, Object.assign(flock.planFlight('scatter', this, {}), { cx: b.x - side * 20, cz: b.z + 30, strength: 80 }), {
      quick: 0.9,
    });
  }

  read() {
    return this.invited;
  }
  show(invited, before) {
    if (this.laidFor !== this.kit.themeName + this.thrift) this.reshape(true);
    if (this.kit.flock.reduced) this.invited = this.places.length;
    this.state = this.invited;
    const more = this.phase === 'changing' ? this.change : before === undefined ? {} : { grand: true, enterSide: this.side };
    this.settle(this.places.slice(0, this.invited), this.options(more));
  }
  // The old flock leaves as one. The new one comes in over a few frames, so that no frame has to call in everybody.
  changeFlock(options, later = 0) {
    this.clearGround();
    this.later = later;
    this.relayout = true;
    if (this.phase === 'waiting') return;
    this.phase = 'changing';
    this.invited = this.wave = 0;
    this.change = options;
  }

  update(dt) {
    const flock = this.kit.flock;
    if (this.later > 0) return void this.later--;
    if (this.phase === 'changing') {
      this.invited = Math.ceil((this.places.length * this.wave) / 14);
      this.kit.lively = true;
    }
    if (this.phase === 'waiting') {
      this.side = Math.random() < 0.5 ? -1 : 1;
      if (flock.reduced) {
        this.phase = 'spelled';
        this.invited = this.places.length;
      } else if (this.visible) this.throwSeed();
    }
    if (this.laidFor !== this.kit.themeName + this.thrift) this.relayout = true;
    if (this.phase === 'thrown') {
      this.clock += dt;
      this.kit.lively = true;
      for (const b of this.birds)
        if (b.leaveAt !== undefined && this.clock > b.leaveAt) {
          b.leaveAt = undefined;
          if (b.mode === 'perch') this.riseFrom(b);
        }
      const due = Math.floor(clamp((this.clock - this.landed + 0.25) / 1.5, 0, 1) * 12) / 12;
      this.invited = Math.max(this.invited, Math.ceil(due * this.places.length));
      if (due === 1) this.phase = 'spelled';
    }
    super.update(dt);
    if (this.phase === 'changing' && this.wave++ === 14) this.phase = 'spelled';
    if (this.grains.length) this.moveGrains(dt);
  }

  moveGrains(dt) {
    const meal = this.meal,
      over = meal.start != null && this.kit.flock.time > meal.start + meal.length + 0.8;
    let moving = false,
      fading = false;
    if (this.moving)
      for (const g of this.grains) {
        if (g.still) continue;
        const t = this.clock - g.start;
        moving = true;
        if (t < 0) continue;
        g.alpha = 1;
        if (t < g.flight) {
          const u = t / g.flight;
          g.x = mix(g.fromX, g.touchX, u);
          g.z = mix(g.fromZ, g.touchZ, u);
          g.y = 120 * (1 - u) + 4 * g.arc * u * (1 - u);
          g.angle = g.turn + (1 - u) * 9 + g.spin * 0.8;
        } else {
          const v = Math.min((t - g.flight) / g.roll, 1),
            left = (1 - v) ** 3,
            w = v / 0.4;
          g.x = mix(g.toX, g.touchX, left);
          g.z = mix(g.toZ, g.touchZ, left);
          g.y = w < 1 ? g.hop * 4 * w * (1 - w) : 0;
          g.angle = g.turn + left * g.spin * 0.8;
          if (v === 1) g.still = true;
        }
      }
    this.moving = moving;
    for (const g of this.grains) {
      if (over && !g.gone && Math.random() < dt * 2.5) g.gone = true; // the last ones are carried off
      if (!g.gone) continue;
      fading = true;
      g.alpha -= dt / 0.12;
    }
    if (fading) this.grains = this.grains.filter(g => g.alpha > 0 || !g.gone);
    if (moving || fading) this.kit.flock.changed = this.kit.lively = true;
  }

  // The seed around one bird, looked up once for each meal.
  seedFor(b) {
    let larder = this.larders.get(b.spot.key);
    if (!larder) {
      const reach = b.scale * 1.5,
        z = b.spot.y / SIN_VIEW;
      larder = this.grains.filter(g => Math.hypot(g.toX - b.spot.x, (g.toZ - z) * 0.8) < reach);
      this.larders.set(b.spot.key, larder);
    }
    for (let tries = 0; tries < 6 && larder.length; tries++) {
      const i = Math.floor(Math.random() * larder.length);
      if (!larder[i].gone) return larder[i];
      larder.splice(i, 1);
    }
    return larder.find(g => !g.gone) || null;
  }

  // Called by the stage while it collects everything that lies on the ground.
  draw(batch) {
    if (!this.visible) return;
    const d = batch.data,
      z0 = this.y / SIN_VIEW;
    for (const g of this.grains) {
      if (g.alpha <= 0) continue;
      if (batch.count >= batch.most) return;
      let o = batch.count++ * batch.stride;
      d[o++] = this.x + g.x;
      d[o++] = g.y;
      d[o++] = z0 + g.z;
      d[o++] = g.size;
      d[o++] = g.angle;
      d[o++] = g.kind;
      d[o++] = ease(0, 1, g.alpha);
      d[o++] = 1;
    }
  }
}

export { Title };
