import KIT_CSS from './kit.css';
import { SEED_SIZE, STYLES, THEMES, clamp, mix, styleName, themeName } from './themes.js';
import { BATH, BIT, COS_VIEW, SIN_VIEW, bathFloor } from './shaders.js';
import { Flock, MAX_BITS, TAU, ease, follow, random } from './flock.js';
import { SONG, THREAD, branch, circle, cup, groove, heart, listenTo, nest, outline, pack, paintOrder, roundRect } from './paint.js';
import { Stage, coarse } from './stage.js';

/* ---- 6. The controls: native inputs, each with a nest or a branch for its birds ---- */

const make = (tag, className, parent, html) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (html) e.innerHTML = html;
  if (parent) parent.appendChild(e);
  return e;
};
const place = (e, x, y, w, h) => Object.assign(e.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
const fire = (el, type, detail) =>
  el.dispatchEvent(detail === undefined ? new Event(type, { bubbles: true }) : new CustomEvent(type, { bubbles: true, detail }));
// Repeatable jitter, so a spot looks the same each time it is laid out.
const hash = text => {
  let h = 7;
  for (const c of String(text)) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0;
  return (h >>> 0) % 9973;
};
const jitter = n => {
  const s = Math.sin(n * 91.7 + 13.3) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};

// What the kit changes on an element and inside it, so that it can be undone.
const OURS = /^(class|style|role|type|tabindex|aria-.+)$/;
const remember = el =>
  [el, ...el.querySelectorAll('*')].map(node => ({
    node,
    attributes: [...node.attributes].filter(a => OURS.test(a.name)).map(a => [a.name, a.value]),
    children: [...node.childNodes],
  }));
function restore(records) {
  for (const { node, attributes, children } of records) {
    for (const { name } of [...node.attributes]) if (OURS.test(name) && !attributes.some(a => a[0] === name)) node.removeAttribute(name);
    for (const [name, value] of attributes) name === 'style' ? (node.style.cssText = value) : node.setAttribute(name, value);
    if (node.childNodes.length !== children.length || children.some((c, i) => c !== node.childNodes[i])) node.replaceChildren(...children);
  }
}

// Sets a value as the browser itself would. Frameworks that watch the property of the element still notice the change.
const enter = (el, value) => Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, value);

// The accent glaze in the recess of a clean control that is on.
const filled = (shape, rim = 6, more) => ({ name: 'bird-mark', pieces: [{ shape, rim, only: true, tint: 'on', ...more }] });

// Shows a finished picture. The page keeps it in main memory, because whatever lies only in graphics memory is gone when the
// browser loses that, as phones do in the background. It is copied, never read, so privacy protection has nothing to change.
function hang(canvas, { canvas: sheet, bitmap, box: [x, y, w, h] }) {
  const picture = bitmap || sheet,
    g = canvas.getContext('2d', { willReadFrequently: true });
  canvas.width = picture.width;
  canvas.height = picture.height;
  g.drawImage(picture, 0, 0);
  bitmap?.close();
  Object.assign(canvas.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
}

class Control {
  constructor(kit, el, width, height) {
    this.kit = kit;
    this.el = el;
    this.birds = [];
    this.width = width;
    this.height = height;
    this.x = this.y = 0;
    this.visible = true;
    this.state = undefined;
    this.lastKind = '';
    const focused = document.activeElement === el;
    this.before = remember(el);
    this.host = make('span', 'bird-ui');
    el.parentNode.insertBefore(this.host, el);
    this.host.appendChild(el);
    el.classList.add('bird-native');
    if (focused) el.focus();
    this.size();
  }
  size() {
    Object.assign(this.host.style, { width: this.width + 'px', height: this.height + 'px' });
  }
  // Listeners that end with the control.
  on(target, type, listener, options) {
    this.life ??= new AbortController();
    target.addEventListener(type, listener, { ...options, signal: this.life.signal });
  }
  // Takes the nest away and gives the plain element back as it was, with the value it has now.
  retire() {
    const focused = document.activeElement === this.el;
    this.retired = true;
    for (const b of this.birds) {
      b.home = null;
      b.mode = 'gone';
    }
    this.birds = [];
    this.life?.abort();
    this.kit.jobs = this.kit.jobs.filter(j => j.owner !== this);
    this.face?.remove();
    if (this.host.contains(this.el)) this.host.replaceWith(this.el);
    else this.host.remove();
    restore(this.before);
    if (focused) this.el.focus();
  }
  // The space one bird takes: the same in every control. Birds that show their profile stand a little further apart.
  get unit() {
    return this.kit.flock.theme.room * this.kit.thrift;
  }
  gap(share) {
    return this.unit * share * (this.kit.flock.theme.turn[0] > 0.4 ? 1.22 : 1);
  }
  get number() {
    return (this.serial ??= this.kit.serial = (this.kit.serial || 0) + 1);
  }
  // Where one bird stands. Which way it looks follows from the key alone, so laying a control out again changes nothing.
  spot(key, x, y, more) {
    const [from, to] = this.kit.flock.theme.turn,
      j = jitter(hash(key) + this.number * 17),
      yaw = Math.sign(j) * mix(from, to, Math.abs(j));
    return { key, x, y, h: 0, yaw, gray: 0, doze: this.off ? 1 : 0, ...more };
  }
  // Put down seed for the birds to come to.
  sow(places, length = 3.3) {
    const flock = this.kit.flock;
    this.feeds = places.length > 0;
    flock.clearSeeds(this);
    this.meal = { start: null, length, total: places.length, eaten: 0 };
    if (this.feeds) flock.addSeeds(this, places);
  }
  // Birds that already stand by the new seed join the meal.
  invite(who = () => true, delay = 0) {
    const flock = this.kit.flock;
    for (const b of this.birds)
      if (b.mode === 'perch' && !(b.spot.doze || b.spot.gray || b.spot.tuck) && who(b)) flock.beginMeal(b, delay + random(0, 0.25));
  }
  pinch(cx, cy, radius, count) {
    return Array.from({ length: count }, () => {
      const a = random(0, TAU),
        r = radius * Math.sqrt(random()) * random(0.6, 1);
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8];
    });
  }
  /* Lay nests and branches under the control, in both styles. Each has two sets of pictures, one for the theme in use and
     one for the theme before it, so going back is instant. A new picture is painted out of sight and then faded in.
     The style that is not in use is painted later, while nothing flies. items: the nests; marks: pieces of the clean style
     that come and go or move with the state: { name, pieces }. Both may be functions of the theme. */
  dress(name, items, parent = this.host, width = this.width, height = this.height, marks = []) {
    const slots = (className, parents) =>
        [0, 1].map(() => ({
          key: '',
          canvases: parents.map(p => {
            const canvas = document.createElement('canvas');
            canvas.className = className;
            p.appendChild(canvas);
            return canvas;
          }),
        })),
      of = v => (typeof v === 'function' ? v(this.kit.themeName) : v);
    const layer = ((this.layers ??= {})[name] ??= (() => {
      const lines = ((this.lines ??= {})[name] = make('span', 'bird-lines')),
        nests = make('span', 'bird-nests');
      parent.prepend(lines, nests);
      const parts = [lines, ...of(marks).map(m => make('span', m.name, lines))];
      const halo = make('span', 'bird-halo', lines);
      return { parts, halo, nest: { on: 0, slots: slots('bird-tray', [nests]) }, clean: { on: 0, slots: slots('bird-piece', parts) } };
    })());
    // Pieces lie in the order they are given: the base first, then every mark.
    for (const s of layer.clean.slots) layer.parts[0].insertBefore(s.canvases[0], layer.parts[1] || layer.parts[0].lastChild);
    Object.assign(layer, { items, marks, width, height });
    for (const p of layer.parts) place(p, 0, 0, width, height);
    for (const style of STYLES) for (const s of layer[style].slots) s.key = '';
    this.paint(name);
  }
  paint(name) {
    const layer = this.layers[name],
      theme = this.kit.themeName,
      off = this.disabled,
      of = v => (typeof v === 'function' ? v(theme) : v);
    for (const style of STYLES) {
      const set = layer[style],
        key = style === 'clean' && off ? theme + ' off' : theme,
        job = name + ' ' + style,
        show = i => {
          set.on = i;
          set.slots.forEach((s, k) => s.canvases.forEach(c => c.classList.toggle('is-on', k === i)));
        };
      const have = set.slots.findIndex(s => s.key === key);
      if (have >= 0) {
        this.kit.drop(this, job);
        show(have);
        continue;
      }
      const next = 1 - set.on,
        slot = set.slots[next],
        used = style === this.kit.styleName,
        items = of(layer.items);
      slot.key = '';
      const pieces = items.map(i => i.clean).filter(Boolean),
        sets = style === 'nest' ? [items] : [pieces, ...of(layer.marks).map(m => m.pieces)];
      if (style === 'clean')
        layer.halo.innerHTML = `<svg width="${layer.width}" height="${layer.height}" aria-hidden="true">${pieces
          .filter(p => p.shape && p.rim && p.tint !== 'face')
          .map(p => outline(p.shape, p.rim + 1.5, ''))
          .join('')}</svg>`;
      this.kit.job(this, job, {
        order: used ? (this.visible ? 0 : 2) : 3,
        kind: 'paint',
        data: () => ({
          style,
          sets,
          theme,
          off,
          width: layer.width,
          height: layer.height,
          scale: clamp(Math.ceil((window.devicePixelRatio || 1) * this.kit.scale), 2, 3),
        }),
        done: pictures => {
          pictures.forEach((p, i) => hang(slot.canvases[i], p));
          slot.key = key;
          show(next);
          // A phone has little memory: once the new picture has faded in, the one of the last theme goes.
          clearTimeout(set.tidying);
          if (coarse())
            set.tidying = setTimeout(() => {
              const last = set.slots[1 - set.on];
              last.key = '';
              for (const c of last.canvases) c.width = c.height = 0;
            }, 1000);
        },
      });
    }
  }
  mark(i, on, name = 'nest') {
    const m = this.lines[name].querySelectorAll('.bird-mark')[i];
    m.classList.toggle('is-on', !!on);
    return m;
  }
  repaint() {
    for (const name in this.layers) this.paint(name);
  }
  focusRing(shape, rim = 6, parent = this.host) {
    this.outlined ??= (() => {
      const e = make('span', 'bird-ring');
      parent.prepend(e);
      return e;
    })();
    this.outlined.innerHTML = `<svg aria-hidden="true">${outline(shape, rim + 5, '')}</svg>`;
  }
  addNest(shape, rim = 6, marks = [filled(shape, rim)]) {
    this.dress('nest', [nest(shape, { rim, seed: this.number })], this.host, this.width, this.height, marks);
    this.focusRing(shape, rim);
  }
  // Fill an area with birds standing in staggered rows.
  pack(prefix, field, inset, x0, y0, x1, y1, more) {
    const u = this.unit,
      dx = this.gap(0.8),
      dy = u * 0.55,
      spots = [],
      cx = (x0 + x1) / 2,
      cy = (y0 + y1) / 2,
      rows = Math.ceil((y1 - y0) / dy / 2);
    for (let j = -rows; j <= rows; j++) {
      const cols = Math.ceil((x1 - x0) / dx / 2) + 1;
      for (let i = -cols; i <= cols; i++) {
        const x = cx + (i + (j & 1 ? 0.5 : 0)) * dx,
          y = cy + j * dy;
        if (field(x, y) > -inset) continue;
        const n = i * 31 + j * 17 + 200;
        spots.push(this.spot(prefix + i + ',' + j, x + jitter(n) * u * 0.05, y + u * 0.3 + jitter(n + 7) * u * 0.03, more));
      }
    }
    return spots;
  }
  // A round huddle: rings of birds around one in the middle.
  huddle(prefix, cx, cy, radius) {
    if (this.kit.flock.theme.ring)
      return (
        radius > 25
          ? [
              [-11, -8, 0.42],
              [11, -9, -0.46],
              [0, 1, 0.3],
              [-10, 11, -0.38],
              [11, 10, 0.44],
            ]
          : [
              [-8, -6, 0.42],
              [8, -5, -0.44],
              [0, 6, 0.32],
            ]
      ).map(([x, y, yaw], i) => this.spot(prefix + i, cx + x, cy + y + this.unit * 0.3, { yaw }));
    const u = this.unit,
      reach = radius - u * 0.36,
      rings = Math.max(1, Math.round(reach / (u * 0.56))),
      spots = [this.spot(prefix + 0, cx, cy + u * 0.32)];
    let n = 1;
    for (let k = 1; k <= rings; k++) {
      const r = (reach * k) / rings,
        count = Math.max(3, Math.round((TAU * r) / this.gap(0.64)));
      for (let i = 0; i < count; i++) {
        const a = ((i + (k % 2) * 0.5) / count) * TAU - Math.PI / 2;
        spots.push(this.spot(prefix + n++, cx + Math.cos(a) * r, cy + Math.sin(a) * r + u * 0.32));
      }
    }
    return spots;
  }
  settle(spots, options) {
    this.spots = spots;
    this.kit.flock.settle(this, spots, options);
  }
  /* Everything in a control and all birds are measured in pixels of the kit. BirdUI.size() says how large those are on the page:
     the browser zooms the elements by it, and places on the page are divided by it. */
  measure() {
    const r = this.host.getBoundingClientRect(),
      { scale, reported } = this.kit;
    this.nx = r.left / reported + window.scrollX / scale;
    this.ny = r.top / reported + window.scrollY / scale;
    this.shown = r.width > 0 && r.height > 0;
    this.hostWidth = r.width / reported;
  }
  // The width of the element around the control.
  get space() {
    return this.host.parentNode.clientWidth / this.kit.scale;
  }
  // Where a finger or a mouse is, counted from the left edge of the control or of an element in it.
  across(e, el = this.host) {
    const r = el.getBoundingClientRect();
    return [e.clientX / this.kit.scale - r.left / this.kit.reported, r.width / this.kit.reported];
  }
  move() {
    const dx = this.nx - this.x,
      dy = this.ny - this.y;
    this.x = this.nx;
    this.y = this.ny;
    if (this.fit && this.kit.refit) {
      const w = this.fit();
      if (w !== this.width) {
        this.width = w;
        this.size();
        this.reshape();
        this.relayout = true;
      }
    }
    if (dx || dy)
      for (const b of this.birds)
        if (b.mode !== 'fly') {
          b.x += dx;
          b.z += dy / SIN_VIEW;
          if (b.beside) b.beside = [b.beside[0] + dx, b.beside[1], b.beside[2] + dy / SIN_VIEW];
        }
    const v = this.kit.flock.view,
      m = 260;
    this.visible = this.shown && this.y + this.height > v.top - m && this.y < v.top + v.height + m;
  }
  get disabled() {
    return !!this.el.disabled;
  }
  update(dt) {
    if (this.later > 0) {
      this.later--;
      return;
    }
    const off = this.disabled;
    if (off !== this.off) {
      if (this.off !== undefined || off) this.repaint();
      this.off = off;
      this.host.classList.toggle('bird-off', off);
      this.relayout = true;
    }
    const state = this.read();
    if (state === this.state && !this.relayout) return;
    const before = this.state;
    this.changed = before !== undefined && state !== before && !this.flockOptions;
    this.state = state;
    this.relayout = false;
    this.show(state, before, before === undefined);
  }
  // A new flock takes over: keep the state, call everybody in again.
  changeFlock(options, later = 0) {
    this.sow([]);
    this.flockOptions = options;
    this.relayout = true;
    this.later = later;
  }
  options(extra) {
    const o = { ...extra, ...this.flockOptions };
    this.flockOptions = null;
    return o;
  }
}

class Toggle extends Control {
  constructor(kit, el) {
    const small = el.dataset.size === 'small';
    super(kit, el, small ? 108 : 146, small ? 54 : 72);
    el.setAttribute('role', 'switch');
    const h = this.height,
      track = roundRect(0, 0, this.width, h, h / 2);
    this.addNest(track, small ? 5 : 6, [
      filled(track, small ? 5 : 6),
      { name: 'bird-thumb', pieces: [{ shape: circle(h / 2, h / 2, h / 2 - 5), kind: 'tile', tint: 'tile' }] },
    ]);
    this.moss = make('span', 'bird-moss', this.host);
    this.host.insertBefore(this.moss, el);
    this.pad = make('span', 'bird-pad', this.host);
    this.host.insertBefore(this.pad, el);
    place(this.pad, 0, 0, h, h);
  }
  read() {
    return this.el.checked;
  }
  show(on) {
    const h = this.height,
      r = h / 2 - 5,
      cx = on ? this.width - h / 2 : h / 2;
    this.moss.style.opacity = on ? 1 : 0;
    this.lines.nest.querySelector('.bird-thumb').style.transform = this.pad.style.transform = `translateX(${on ? this.width - h : 0}px)`;
    this.mark(0, on);
    if (this.changed) this.sow(this.pinch(cx, h / 2 + 4, r * 0.95, Math.round(r * 1.15)));
    this.settle(this.huddle(on ? 'r' : 'l', cx, h / 2, r), this.options());
  }
}

class Check extends Control {
  constructor(kit, el) {
    const small = el.dataset.size === 'small',
      s = small ? 84 : 92;
    super(kit, el, s, s);
    this.addNest(roundRect(0, 0, s, s, s * 0.28), small ? 5 : 6);
  }
  read() {
    return this.el.checked;
  }
  show(on) {
    // A check mark needs all of its birds, so this shape is never thinned out on slow machines.
    const s = this.width,
      u = this.kit.flock.theme.room,
      spots = [],
      path = [
        [0.17, 0.5],
        [0.4, 0.77],
        [0.84, 0.22],
      ].map(p => [p[0] * s, p[1] * s]),
      seeds = [];
    let n = 0;
    if (on)
      for (let k = 0; k < 2; k++) {
        const [a, b] = [path[k], path[k + 1]],
          length = Math.hypot(b[0] - a[0], b[1] - a[1]),
          count = Math.max(1, Math.round(length / (u * (u > 28 ? 0.56 : 0.46))));
        // Long birds lie along the stroke: on the short arm they look up to the left, on the long one up to the right.
        const along = this.kit.flock.theme.turn[0] > 0.4 ? { yaw: k ? 1.32 : -1.32, pitch: k ? 0.8 : 0.72 } : {};
        for (let i = k; i <= count; i++)
          spots.push(this.spot('c' + n++, mix(a[0], b[0], i / count), mix(a[1], b[1], i / count) + u * 0.3, along));
        for (let d = 0, side = 1; d < length; d += 0.86 * SEED_SIZE[this.kit.flock.theme.seed[0]], side = -side) {
          const nx = (a[1] - b[1]) / length,
            ny = (b[0] - a[0]) / length,
            off = side * random(1.2, 3);
          seeds.push([mix(a[0], b[0], d / length) + nx * off, mix(a[1], b[1], d / length) + ny * off + 2]);
        }
      }
    this.mark(0, on);
    if (this.changed || !on) this.sow(seeds);
    this.settle(spots, this.options(on ? {} : { kind: Math.random() < 0.5 && this.lastKind !== 'scatter' ? 'scatter' : undefined }));
  }
}

class Radio extends Control {
  // The nest is as wide as the bird of the theme needs it; the space around it is always the same.
  constructor(kit, el) {
    super(kit, el, 62, 62);
    this.dress(
      'nest',
      theme => [nest(this.round(theme), { rim: 5, seed: this.number })],
      this.host,
      62,
      62,
      theme => [filled(this.round(theme), 5)],
    );
    this.ringNow();
  }
  round(theme) {
    return circle(31, 31, THEMES[theme].ring || 17.5);
  }
  ringNow() {
    this.focusRing(this.round(this.kit.themeName), 5);
  }
  repaint() {
    super.repaint();
    this.ringNow();
  }
  read() {
    return this.el.checked;
  }
  show(on, before) {
    const o = this.options();
    this.mark(0, on);
    if (!on) this.sow([]);
    if (on) {
      // The bird that sat on the other ring of this group moves over; it is never replaced.
      const other = this.kit.controls.find(
          c => c !== this && c instanceof Radio && c.el.name === this.el.name && c.el.form === this.el.form && c.birds.length,
        ),
        bird = other && other.birds[0];
      const spot = this.spot('one', 31, 31 + this.unit * 0.38, {
        yaw: this.kit.flock.theme.ring ? 0.86 : mix(...this.kit.flock.theme.turn, 0.45),
        species: this.kit.flock.theme.one,
      });
      if (this.changed) this.sow(this.pinch(31, 36, 10, 6), 2.8);
      if (bird && !this.kit.flock.reduced && this.kit.flock.fits(bird, spot)) {
        other.birds.length = 0;
        this.birds.push(bird);
        bird.home = this;
        bird.spot = { key: 'moving' };
        o.quick = 0.45;
      }
      this.settle([spot], o);
    } else if (
      !this.kit.controls.some(
        c => c !== this && c instanceof Radio && c.el.name === this.el.name && c.el.form === this.el.form && c.el.checked,
      ) ||
      this.kit.flock.reduced
    )
      this.settle([], o);
    else this.kit.flock.time && (this.spots = []);
  }
}

class Slider extends Control {
  constructor(kit, el) {
    super(kit, el, Math.round(Math.max(220, el.parentNode.clientWidth / kit.scale)), 68);
    this.fluid = true;
    this.size();
    this.reading = make('output', 'bird-text', this.host);
    this.reading.setAttribute('aria-hidden', 'true');
    Object.assign(this.reading.style, {
      top: '-58px',
      left: 0,
      width: '80px',
      marginLeft: '-40px',
      textAlign: 'center',
      fontWeight: 500,
      fontSize: '1.25em',
    });
    // The handle is a small seed cup that slides along the branch.
    this.knob = make('span', 'bird-knob', this.host);
    this.host.insertBefore(this.knob, el);
    place(this.knob, -30, 4, 60, 60);
    this.basket();
    this.focusRing(roundRect(4, 4, 52, 46, 20), 0, this.knob);
    this.tray();
    this.drag();
  }
  basket() {
    this.dress('knob', theme => [cup({ x: 30, y: 21, seed: 5, kinds: THEMES[theme].seed })], this.knob, 60, 60);
  }
  size() {
    this.host.style.width = this.fluid ? 'calc(100% - 24px)' : this.width + 'px';
    this.host.style.height = this.height + 'px';
  }
  tray() {
    this.dress(
      'branch',
      [
        branch({
          from: [4, this.height / 2 + 2],
          to: [this.width - 6, this.height / 2 + 2],
          thick: [4.2, 2.3],
          bend: 2.2,
          twigs: Math.round(this.width / 90),
          seed: this.number,
        }),
      ],
      this.host,
      this.width,
      this.height,
      [{ name: 'bird-fill', pieces: [{ ...groove(4, this.height / 2 + 2, this.width - 6), only: true, tint: 'level' }] }],
    );
    this.filled = this.lines.branch.querySelector('.bird-fill');
  }
  // Map the pointer to the drawn track, not to the browser's own hidden thumb.
  drag() {
    const el = this.el,
      set = e => {
        const [x, width] = this.across(e),
          m = this.height / 2,
          min = +el.min || 0,
          max = el.max === '' ? 100 : +el.max,
          t = clamp((x - m) / (width - 2 * m), 0, 1),
          old = el.value;
        enter(el, min + t * (max - min));
        if (el.value !== old) fire(el, 'input');
      };
    this.on(el, 'pointerdown', e => {
      if (el.disabled || e.button) return;
      e.preventDefault();
      el.focus({ focusVisible: false });
      el.setPointerCapture(e.pointerId);
      this.dragging = el.value;
      set(e);
    });
    this.on(el, 'pointermove', e => {
      if (this.dragging !== undefined && el.hasPointerCapture(e.pointerId)) set(e);
    });
    const end = () => {
      if (this.dragging === undefined) return;
      if (this.dragging !== el.value) fire(el, 'change');
      this.dragging = undefined;
    };
    this.on(el, 'pointerup', end);
    this.on(el, 'pointercancel', end);
    el.style.touchAction = 'pan-y';
  }
  read() {
    const w = Math.round(this.hostWidth);
    if (w && w !== this.width) {
      this.width = w;
      this.tray();
      this.relayout = true;
    }
    return this.el.value;
  }
  show(value, before, first) {
    const el = this.el,
      min = +el.min || 0,
      max = el.max === '' ? 100 : +el.max,
      t = (value - min) / (max - min || 1),
      m = this.height / 2;
    const was = this.goal;
    this.reading.textContent = value;
    this.goal = m + t * (this.width - 2 * m);
    if (first || this.at === undefined) this.at = this.goal;
    this.line(first ? {} : { quick: 1 });
    if (this.changed) this.spill(was);
  }
  /* The birds on the filled part line up behind the cup and shuffle along the branch after it. They are counted from
     the cup, so newcomers land at the far end. One more bird sits at the cup itself. At zero the branch is empty. */
  line(options) {
    const c = this.height / 2,
      start = 8,
      room = this.goal - 27 - start,
      empty = this.goal <= c + 0.5,
      n = empty ? 0 : Math.max(0, Math.floor(room / this.gap(0.56)));
    this.row = Array.from({ length: n }, (_, i) => this.spot('f' + i, 0, c + 3, { reach: 44 }));
    this.guest = empty ? null : this.spot('cup', 0, 23, { glue: true, yaw: -mix(...this.kit.flock.theme.turn, 0.7), h: 3, snack: true });
    this.slide(0);
    this.settle(this.guest ? [...this.row, this.guest] : this.row, this.options(options));
  }
  // Moving up, the cup spills a few seeds on the branch. They are gone after a peck or two, so nobody falls behind.
  spill(was) {
    const flock = this.kit.flock,
      c = this.height / 2,
      from = Math.max(was, this.goal - 150) - 24,
      to = this.goal - 24;
    for (const s of flock.bits) if (s.control === this && s.seed && s.x > to) s.gone = true;
    if (to <= from || flock.reduced) return;
    this.spilled = (this.spilled || 0) + to - from;
    const places = [];
    for (; this.spilled > 8; this.spilled -= 8) places.push([random(from, to), c + 3 + random(-1, 1)]);
    if (!places.length) return;
    this.feeds = true;
    this.meal = {
      start: null,
      length: 0.7,
      total: places.length + flock.bits.filter(s => s.control === this && s.seed && !s.gone).length,
      eaten: 0,
    };
    flock.addSeeds(this, places);
    this.invite(b => !b.meal && b.spot !== this.guest && this.at - b.spot.x < 130);
  }
  slide(dt) {
    this.at = this.kit.flock.reduced ? this.goal : follow(this.at, this.goal, 32, dt);
    if (Math.abs(this.at - this.goal) < 0.05) this.at = this.goal;
    else this.kit.lively = true;
    const n = this.row.length,
      room = this.at - 27 - 8;
    this.row.forEach((s, i) => {
      s.x = this.at - 27 - ((i + 0.5) / n) * room + jitter(i) * 1.5;
    });
    if (this.guest) this.guest.x = this.at + 15;
    this.filled.style.clipPath = `inset(0 ${(this.width - (this.at > this.height / 2 + 1 ? this.at - 8 : 0)).toFixed(1)}px 0 0)`;
    this.reading.style.transform = this.knob.style.transform = `translateX(${this.at.toFixed(2)}px)`;
  }
  update(dt) {
    super.update(dt);
    if (this.at !== this.goal) this.slide(dt);
  }
}

class Segment extends Control {
  constructor(kit, box) {
    const radios = [...box.querySelectorAll('input[type=radio]')];
    super(kit, box, 414, 100);
    box.classList.remove('bird-native');
    this.radios = radios;
    this.width = this.fit();
    this.size();
    const w = this.part;
    Object.assign(box.style, { position: 'absolute', inset: 0, margin: 0, padding: 0, border: 0 });
    if (!box.getAttribute('role')) box.setAttribute('role', 'radiogroup');
    this.parts = radios.map((r, i) => {
      const label = r.closest('label') || make('label', '', box),
        text = label.textContent.trim();
      label.textContent = '';
      label.className = 'bird-segment-part';
      Object.assign(label.style, { left: 6 + i * w + 'px', width: w + 'px' });
      r.classList.add('bird-native');
      label.appendChild(r);
      make('span', 'bird-word', label).appendChild(Object.assign(document.createElement('span'), { textContent: text }));
      return label;
    });
    this.addNest(roundRect(0, 0, this.width, 100, 50), 6, this.pill);
    this.pad = make('span', 'bird-pad', this.host);
    this.host.insertBefore(this.pad, box);
    place(this.pad, 6, 0, w, 100);
  }
  fit() {
    const n = this.radios.length;
    this.part = Math.floor(clamp((this.space - 36 || 400) / n, 76, +this.el.dataset.part || 134));
    return this.part * n + 12;
  }
  get pill() {
    return [{ name: 'bird-mark', pieces: [{ shape: roundRect(9, 6, this.part - 6, 88, 44), kind: 'tile', tint: 'tileOn' }] }];
  }
  reshape() {
    const w = this.part;
    this.addNest(roundRect(0, 0, this.width, 100, 50), 6, this.pill);
    place(this.pad, 6, 0, w, 100);
    this.parts.forEach((p, i) => Object.assign(p.style, { left: 6 + i * w + 'px', width: w + 'px' }));
  }
  read() {
    return this.radios.findIndex(r => r.checked);
  }
  get disabled() {
    return this.radios.every(r => r.disabled);
  }
  show(index) {
    this.parts.forEach((p, i) => p.classList.toggle('is-on', i === index));
    this.pad.style.opacity = index < 0 ? 0 : 1;
    this.mark(0, index >= 0).style.transform = this.pad.style.transform = `translateX(${Math.max(index, 0) * this.part}px)`;
    if (index < 0) return this.settle([], this.options());
    // A wreath of birds around the word: one row stands behind it and one in front, so the word stays clear.
    const u = this.unit,
      cx = 6 + (index + 0.5) * this.part,
      spots = [],
      half = this.part / 2 - 18,
      behind = 28,
      front = 93,
      step = this.gap(u > 28 ? 0.72 : 0.62),
      n = Math.max(2, Math.round((2 * half) / step));
    for (const [row, y] of [
      ['a', behind],
      ['b', front],
    ])
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * 2 - 1,
          bow = 7 * x * x * (row === 'a' ? 1 : -1);
        spots.push(this.spot(index + row + i, cx + x * half, y + bow));
      }
    if (this.changed)
      this.sow(
        Array.from({ length: 46 }, (_, i) => {
          const a = ((i + random(-0.4, 0.4)) / 46) * TAU;
          return [cx + Math.cos(a) * (half + random(-4, 4)), 53 + Math.sin(a) * random(27, 35)];
        }),
      );
    this.settle(spots, this.options());
  }
}

class Password extends Control {
  constructor(kit, el) {
    super(kit, el, 320, 64);
    this.width = this.fit();
    this.size();
    el.classList.add('bird-native-field');
    this.reshape();
    this.reveal = make('button', 'bird-reveal', this.host, 'Show');
    Object.assign(this.reveal, { type: 'button' });
    this.reveal.setAttribute('aria-label', 'Show password');
    this.reveal.setAttribute('aria-pressed', 'false');
    // Switched on, the birds leave and the text stands on the branch. Switched off, they cover every letter again.
    this.reveal.addEventListener('click', () => {
      const on = (this.open = !this.open),
        from = el.selectionStart,
        to = el.selectionEnd;
      el.type = on ? 'text' : 'password';
      this.reveal.textContent = on ? 'Hide' : 'Show';
      this.reveal.setAttribute('aria-pressed', on);
      this.host.classList.toggle('is-open', on);
      el.setSelectionRange(from, to);
      this.relayout = true;
    });
    this.caret = make('span', 'bird-caret', this.host);
    this.selection = make('span', 'bird-selection', this.host);
    this.host.insertBefore(this.selection, el);
    this.ids = [];
    this.nextId = 0;
    this.text = '';
    const index = e => clamp(Math.round((this.across(e)[0] - this.left) / this.pitch), 0, el.value.length);
    this.on(el, 'pointerdown', e => {
      if (e.button || el.disabled || this.open) return;
      e.preventDefault();
      el.focus();
      this.anchor = e.shiftKey ? el.selectionStart : index(e);
      const i = index(e);
      el.setSelectionRange(Math.min(i, this.anchor), Math.max(i, this.anchor));
      el.setPointerCapture(e.pointerId);
    });
    this.on(el, 'pointermove', e => {
      if (this.anchor == null || !el.hasPointerCapture(e.pointerId)) return;
      const i = index(e);
      el.setSelectionRange(Math.min(i, this.anchor), Math.max(i, this.anchor), i < this.anchor ? 'backward' : 'forward');
    });
    this.on(el, 'pointerup', () => {
      this.anchor = null;
    });
    this.on(el, 'dblclick', () => el.select());
  }
  fit() {
    return Math.round(clamp(this.space - 24 || 320, 200, 320));
  }
  // Text stands on a branch as it would on the line of a form.
  reshape() {
    this.dress('branch', [branch({ from: [0, 50], to: [this.width - 4, 49], thick: [3.8, 2.1], bend: 1.7, twigs: 4, seed: this.number })]);
    this.focusRing(roundRect(0, 0, this.width, 64, 20), 0);
  }
  get left() {
    return 14;
  }
  get pitch() {
    const natural = this.kit.flock.theme.room * 0.92;
    return Math.min(natural, (this.width - 96) / Math.max(this.el.value.length, 1));
  }
  read() {
    const el = this.el,
      a = el.selectionStart || 0,
      b = el.selectionEnd || 0,
      p = this.pitch,
      atX = this.left + (el.selectionDirection === 'backward' ? a : b) * p;
    if (this.caretAt !== atX) {
      this.caretAt = atX;
      Object.assign(this.caret.style, { left: atX - 1 + 'px', top: '18px' });
    }
    const range = document.activeElement === el && b > a ? `${a},${b},${p}` : '';
    if (range !== this.range) {
      this.range = range;
      Object.assign(this.selection.style, {
        opacity: range ? 0.22 : 0,
        left: this.left + a * p + 'px',
        top: '12px',
        width: (b - a) * p + 'px',
      });
    }
    return el.value;
  }
  show(value, before) {
    const old = this.text;
    let head = 0,
      tail = 0;
    while (head < old.length && head < value.length && old[head] === value[head]) head++;
    while (tail < old.length - head && tail < value.length - head && old[old.length - 1 - tail] === value[value.length - 1 - tail]) tail++;
    const fresh = [];
    for (let i = head; i < value.length - tail; i++) fresh.push(this.nextId++);
    this.ids.splice(head, old.length - head - tail, ...fresh);
    this.text = value;
    const p = this.pitch,
      spots = this.ids.map((id, i) => this.spot('p' + id, this.left + (i + 0.5) * p, 50, { tuck: 1 }));
    if (this.off !== this.reveal.disabled) this.reveal.disabled = this.off;
    this.settle(this.open ? [] : spots, this.options(before === undefined || this.open ? {} : { quick: 0.7 }));
  }
}

class Stepper extends Control {
  constructor(kit, el) {
    super(kit, el, 300, 164);
    el.classList.add('bird-native-number');
    place(el, 150 - 34, 82 - 26, 68, 52);
    this.host.style.color = 'var(--bird-ink)';
    // The units perch on a wreath around the number.
    this.dress(
      'nest',
      [
        nest(circle(150, 82, 58), { rim: 6.5, floor: false, seed: this.number }),
        nest(circle(24, 82, 20), { rim: 4.5, seed: this.number + 50, clean: { kind: 'button' } }),
        nest(circle(276, 82, 20), { rim: 4.5, seed: this.number + 51, clean: { kind: 'button' } }),
      ],
      this.host,
      this.width,
      this.height,
      // Both buttons pressed in, and unglazed when there is nothing to add or take away.
      [
        ['is-less', 24],
        ['is-more', 276],
      ].flatMap(([name, x]) => [
        { name: 'bird-press ' + name, pieces: [{ shape: circle(x, 82, 20), rim: 4.5, cove: 6, deep: 1.25, drop: 0 }] },
        { name: 'bird-matte ' + name, pieces: [{ shape: circle(x, 82, 20), rim: 4.5, cove: 6, drop: 0, off: true }] },
      ]),
    );
    this.focusRing(circle(150, 82, 58), 8);
    const step = (name, x, icon, way) => {
      const b = make(
        'button',
        'bird-step ' + (way > 0 ? 'is-more' : 'is-less'),
        this.host,
        `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${icon}"/></svg>`,
      );
      b.type = 'button';
      b.tabIndex = -1;
      b.setAttribute('aria-label', name);
      place(b, x, 60, 44, 44);
      b.addEventListener('click', () => {
        const old = el.value;
        if (old === '') enter(el, el.min || 0);
        way > 0 ? el.stepUp() : el.stepDown();
        if (el.value !== old) {
          fire(el, 'input');
          fire(el, 'change');
        }
      });
      return b;
    };
    this.less = step('One fewer', 2, 'M2.5 8h11', -1);
    this.more = step('One more', 254, 'M2.5 8h11M8 2.5v11', 1);
  }
  get max() {
    return this.el.max === '' ? 12 : +this.el.max;
  }
  read() {
    return this.el.value;
  }
  show(value, before) {
    const max = Math.min(this.max, 24),
      min = this.el.min === '' ? 0 : +this.el.min,
      n = clamp(Math.floor(+value || 0), 0, max),
      spots = [];
    this.less.disabled = this.off || (+value || 0) <= min;
    this.more.disabled = this.off || (+value || 0) >= this.max;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / max) * TAU;
      spots.push(this.spot('s' + i, 150 + Math.cos(a) * 60, 82 + Math.sin(a) * 61));
    }
    if (this.changed) {
      const from = clamp(Math.floor(+before || 0), 0, max);
      this.sow(
        spots.slice(from).flatMap(s => [
          [s.x + 5, s.y + 1],
          [s.x - 4, s.y + 2],
          [s.x + 1, s.y + 4],
        ]),
        2.4,
      );
    }
    this.settle(spots, this.options(before === undefined ? {} : { quick: 0.35 }));
  }
}

class Rating extends Control {
  constructor(kit, el) {
    super(kit, el, 5 * 62, 62);
    this.host.classList.add('is-many');
    this.width = this.fit();
    this.size();
    this.reshape();
    const at = e => clamp(Math.ceil(this.across(e)[0] / this.pitch), 1, 5),
      set = v => {
        if (+el.value === v) return;
        enter(el, v);
        fire(el, 'input');
      };
    this.on(el, 'pointerdown', e => {
      if (el.disabled || e.button) return;
      e.preventDefault();
      el.focus({ focusVisible: false });
      el.setPointerCapture(e.pointerId);
      this.from = el.value;
      const v = at(e);
      set(+el.value === v ? v - 1 : v);
    });
    this.on(el, 'pointermove', e => {
      if (this.from !== undefined && el.hasPointerCapture(e.pointerId) && Math.abs(e.movementX) > 0) set(at(e));
    });
    const end = () => {
      if (this.from === undefined) return;
      if (this.from !== el.value) fire(el, 'change');
      this.from = undefined;
    };
    this.on(el, 'pointerup', end);
    this.on(el, 'pointercancel', end);
  }
  fit() {
    this.pitch = Math.floor(clamp((this.space - 24 || 360) / 5, 48, 63));
    return this.pitch * 5;
  }
  round(i, theme) {
    return circle((i + 0.5) * this.pitch, 31, Math.min(THEMES[theme].ring || 17.5, this.pitch / 2 - 7.5));
  }
  reshape() {
    const five = [0, 1, 2, 3, 4];
    this.dress(
      'nest',
      theme => five.map(i => nest(this.round(i, theme), { rim: 5, seed: this.number + i * 13 })),
      this.host,
      this.width,
      this.height,
      theme => five.map(i => filled(this.round(i, theme), 5)),
    );
    this.focusRing(roundRect(0, 0, this.width, 62, 31), 0);
  }
  read() {
    return +this.el.value;
  }
  show(value, before) {
    for (let i = 0; i < 5; i++) this.mark(i, i < value);
    const theme = this.kit.flock.theme,
      spots = theme.five.map((species, i) =>
        this.spot('r' + i, (i + 0.5) * this.pitch, 31 + this.unit * 0.34, {
          species,
          yaw: [0.5, 0.25, 0.1, -0.25, -0.5][i] * (theme.ring ? 0.5 : 1) + Math.sign([1, 1, 1, -1, -1][i]) * theme.turn[0] * 0.7,
          gray: i < value ? 0 : 1,
          look: i < value && !this.off,
        }),
      );
    const old = this.spots;
    if (this.changed)
      this.sow(
        spots.slice(before, value).flatMap(s => this.pinch(s.x + 3 * Math.sign(s.yaw), 39, 9, 5)),
        2.8,
      );
    this.settle(spots, this.options());
    if (old && before !== undefined)
      for (const b of this.birds) {
        const i = +b.spot.key.slice(1),
          woke = i < value && i >= before,
          dozes = i >= value && i < before;
        if (b.mode === 'perch' && woke) {
          this.kit.flock.beginMeal(b, 0.35 + 0.06 * Math.abs(i - before));
        }
        if (dozes) {
          b.move = '';
          b.meal = 0;
        }
      }
  }
}

class Like extends Control {
  constructor(kit, el) {
    super(kit, el, 196, 112);
    this.shape = heart(116, 112);
    this.addNest(this.shape);
    this.base = +el.dataset.count || 0;
    this.count = make('span', 'bird-text', this.host);
    Object.assign(this.count.style, { left: '142px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.45em', fontWeight: 500 });
  }
  read() {
    return this.el.checked;
  }
  show(on) {
    this.count.textContent = (this.base + (on ? 1 : 0)).toLocaleString('en-US');
    this.mark(0, on);
    if (this.changed)
      this.sow(
        on
          ? Array.from({ length: 130 }, () => [random(6, 110), random(6, 106)])
              .filter(p => this.shape(...p) < -9)
              .slice(0, 64)
          : [],
      );
    this.settle(
      on ? [...this.pack('k', this.shape, this.unit * 0.17, 0, 0, 116, 112).filter(s => s.y < 98), this.spot('tip', 58, 103)] : [],
      this.options(),
    );
  }
}

/* Progress as a birdbath: the basin fills with water, more birds come to drink and bathe the fuller it gets, and at 100
   the fountain springs up, they shake off the water and leave. */
class Loading extends Control {
  constructor(kit, el) {
    super(kit, el, 200, 186);
    this.cx = 100;
    this.cy = 92;
    this.bath = null;
    this.focusRing(roundRect(8, 8, 184, 172, 40), 0);
    this.text = make('span', 'bird-text', this.host);
    Object.assign(this.text.style, {
      left: 0,
      right: 0,
      bottom: 0,
      textAlign: 'center',
      fontSize: '1.3em',
      fontWeight: 500,
      lineHeight: 1.2,
    });
    this.done = false;
    this.jet = 0;
    this.stir = 0;
    this.level = 3;
  }
  read() {
    const el = this.el;
    return clamp(Math.round(el.tagName === 'PROGRESS' ? (el.max ? el.value / el.max : 0) * 100 : +el.value || 0), 0, 100);
  }
  show(value, before) {
    this.text.textContent = value + '%';
    if (this.el.tagName !== 'PROGRESS') this.el.setAttribute('aria-label', `${this.el.dataset.label || 'Loading'}, ${value} percent`);
    if (before === undefined) this.level = this.levelAt(value);
    if (value !== before) this.stir = 1.2;
    if (value < 100) this.done = false;
    else if (!this.done && before !== undefined) {
      this.done = true;
      this.burstAt = 0.95;
      this.jet = 1.7;
      fire(this.el, 'complete');
      for (const b of this.birds)
        if (b.mode === 'perch') {
          this.kit.flock.start(b, 'shake', 0.75);
          b.moveTime = -random(0, 0.15);
        }
    }
    if (this.done && this.burstAt <= 0) return this.settle([], this.options({ kind: 'scatter' }));
    // Some stand on the rim and drink, some wade in once the water is deep enough. Angles in degrees, 90 is the front.
    const few = this.kit.flock.theme.room > 28,
      places = [
        [6, -122, 73],
        [18, -48, 73],
        [30, 172, 73],
        [40, -100, 24],
        [50, -8, 73],
        ...(few
          ? []
          : [
              [58, 150, 30],
              [64, -84, 73],
            ]),
        [70, 24, 36],
        ...(few
          ? []
          : [
              [78, -150, 50],
              [86, 62, 34],
            ]),
      ],
      spots = [];
    places.forEach(([from, angle, r], i) => {
      if (value < from) return;
      const a = (angle * Math.PI) / 180,
        x = Math.cos(a) * r,
        z = Math.sin(a) * r,
        rim = r > 60,
        h = rim ? BATH.height - 0.6 : bathFloor(r);
      spots.push(
        this.spot('b' + i, this.cx + x, this.cy + z * SIN_VIEW, {
          h,
          ground: h,
          bottom: h,
          wet: rim ? 'sip' : 'bathe',
          yaw: Math.atan2(-x, -z) + jitter(i) * 0.35,
        }),
      );
    });
    this.settle(spots, this.options({ quick: 0.2 }));
  }
  // The rim of the water moves outward steadily, whatever the shape of the bowl.
  levelAt(value) {
    return value > 0 ? bathFloor(BATH.inner * mix(0.16, 1, Math.pow(value / 100, 0.72))) + 0.4 : 2.6;
  }
  ring(x, z, power) {
    const r = this.bath.rings[this.bath.next++ % 8];
    r[0] = x;
    r[1] = z;
    r[2] = 0;
    r[3] = power;
  }
  update(dt) {
    super.update(dt);
    const flock = this.kit.flock,
      still = flock.reduced;
    if (this.done && this.burstAt > 0) {
      this.burstAt -= dt;
      if (this.burstAt <= 0) this.relayout = true;
    }
    if (!this.kit.stage) return;
    const bath = (this.bath ??= this.kit.stage.addBath()),
      goal = this.levelAt(this.state),
      old = this.level;
    bath.x = this.x + this.cx;
    bath.y = this.y + this.cy;
    bath.shown = this.visible;
    if (!this.visible) return;
    this.level = still ? goal : follow(this.level, goal, goal < this.level ? 2.2 : 5, dt);
    if (Math.abs(this.level - goal) < 0.02) this.level = goal;
    bath.level = this.level;
    this.stir -= dt;
    const busy = !still && (this.stir > 0 || this.jet > 0) ? 1 : 0;
    bath.lively = follow(bath.lively, busy, busy ? 4 : 1.1, dt);
    if (bath.lively < 0.01 && !busy) bath.lively = 0;
    bath.spring = bath.lively * (this.state > 0 ? 1 : 0);
    const X = bath.x,
      Z = bath.y / SIN_VIEW;
    let rings = false;
    for (const r of bath.rings)
      if (r[2] < 3) {
        r[2] += dt;
        rings = true;
      }
    if (still) {
      flock.changed ||= old !== this.level;
      return;
    }
    // Bathers stay at the surface while the water rises under them.
    for (const s of this.spots || []) if (s.wet === 'bathe') s.h = s.ground = Math.max(s.bottom, this.level - 5.5);
    for (const b of this.birds)
      if (b.mode === 'perch' && b.spot) {
        const wade = b.spot.wet === 'bathe',
          x = b.x - X,
          z = b.z - Z,
          washing = (b.move === 'bathe' && b.moveTime > 0.25 && b.moveTime < b.moveLength - 0.2) || (b.move === 'shake' && b.moveTime > 0);
        if (b.wasFlying) {
          b.wasFlying = false;
          if (wade) {
            this.ring(x, z, 0.9);
            flock.splash(b.x, this.level, b.z, 7, 75);
          }
        }
        b.dabble = (b.dabble || 0) - dt;
        if (b.dabble > 0) continue;
        if (washing) {
          b.dabble = 0.09;
          flock.splash(b.x + random(-6, 6), b.y + (wade ? 8 : 14), b.z + random(-5, 5), 3, 105);
          if (wade && Math.random() < 0.4) this.ring(x, z, 0.7);
        } else if (b.move === 'sip' && b.moveTime > b.moveLength * 0.18 && b.moveTime < b.moveLength * 0.3) {
          b.dabble = 0.5;
          const k = 1 - 13 / Math.hypot(x, z);
          this.ring(x * k, z * k, 0.5);
        }
      } else if (b.mode === 'fly') b.wasFlying = true;
    if (this.jet > 0) {
      this.jet -= dt;
      const power = Math.min(1, this.jet * 1.6);
      for (let n = this.jet > 0 ? Math.floor(dt * 420 + Math.random()) : 0; n > 0; n--) {
        const a = random(0, TAU),
          v = random(2, 26) * (Math.random() < 0.35 ? 2 : 1);
        if (flock.bits.length < MAX_BITS)
          flock.bits.push({
            x: X + random(-1.5, 1.5),
            y: this.level + 1,
            z: Z,
            vx: Math.cos(a) * v,
            vz: Math.sin(a) * v,
            vy: random(290, 400) * power,
            size: random(1.5, 3.4),
            kind: BIT.drop,
            angle: 0,
            alpha: 1,
            stretch: 1,
            age: 0,
            floor: this.level,
            onLand: d => {
              if (Math.random() < 0.1 && this.bath) this.ring(d.x - X, d.z - Z, 0.45);
            },
          });
      }
    }
    if (bath.lively > 0 || rings || old !== this.level) {
      bath.time += dt;
      this.kit.lively = flock.changed = true;
    }
  }
}

/* A small music player: play, pause and seek. The birds on the wire rise and dip with the sound itself.
   data-src is the song: a file next to the page or a data: address. */
class Music extends Control {
  constructor(kit, el) {
    super(kit, el, 380, 92);
    this.width = this.fit();
    this.size();
    el.type = 'button';
    this.title = el.dataset.label || 'music';
    this.duration = 0;
    this.level = [];
    this.speed = [];
    this.icon = make('span', 'bird-play', this.host);
    place(this.icon, 8, 24, 44, 44);
    this.clock = make('span', 'bird-text bird-clock', this.host, '<span>0:00</span><small>0:00</small>');
    this.track = make(
      'span',
      '',
      this.host,
      '<svg class="bird-wire" aria-hidden="true"><path class="is-shade"/><path/><path class="is-played" pathLength="100"/><path class="is-shine"/><circle r="4.2"/></svg>',
    );
    [this.shadeLine, this.wire, this.played, this.shineLine, this.bead] = this.track.querySelectorAll('path,circle');
    this.host.insertBefore(this.track, el);
    this.seek = make('input', 'bird-native bird-seek', this.host);
    Object.assign(this.seek, { type: 'range', min: 0, max: 1, step: 1, value: 0 });
    this.seek.setAttribute('aria-label', 'Position in ' + this.title);
    this.reshape();
    this.on(el, 'click', () => (this.playing ? this.pause() : this.play()));
    const seek = this.seek,
      to = e => {
        const [x, width] = this.across(e, seek);
        this.jump(clamp((x - 8) / (width - 16), 0, 1) * this.duration);
      };
    seek.addEventListener('pointerdown', e => {
      if (e.button || !this.duration) return;
      e.preventDefault();
      seek.focus({ focusVisible: false });
      seek.setPointerCapture(e.pointerId);
      this.dragging = true;
      to(e);
    });
    seek.addEventListener('pointermove', e => {
      if (this.dragging) to(e);
    });
    for (const t of ['pointerup', 'pointercancel'])
      seek.addEventListener(t, () => {
        this.dragging = false;
      });
    seek.addEventListener('input', e => {
      e.stopPropagation();
      this.jump(+seek.value);
    });
    seek.addEventListener('change', e => e.stopPropagation());
    seek.addEventListener('keydown', e => {
      const by = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageUp: 15, PageDown: -15 }[e.key];
      if (by) {
        e.preventDefault();
        this.jump(this.now + by);
      }
    });
  }
  fit() {
    return Math.round(clamp(this.space - 24 || 344, 240, 344));
  }
  retire() {
    this.audio?.pause();
    if (this.songAddress) URL.revokeObjectURL(this.songAddress);
    super.retire();
  }
  // The play button is a nest. A wire runs from it to a twig standing at the far end.
  reshape() {
    const x = this.width - 56;
    this.dress(
      'nest',
      [
        nest(circle(30, 46, 23), { rim: 5, seed: this.number, clean: { kind: 'button' } }),
        branch({
          from: [x, 78],
          to: [x + 3, 32],
          thick: [2.5, 1.5],
          bend: 1.2,
          twigs: 2,
          seed: this.number,
          haze: false,
          clean: { shape: circle(x + 2, 54, 6), kind: 'tile', tint: 'tile' },
        }),
      ],
      this.host,
      this.width,
      this.height,
      [
        { name: 'bird-press', pieces: [{ shape: circle(30, 46, 23), rim: 5, cove: 7, deep: 1.25, drop: 0 }] },
        { name: 'bird-mark', pieces: [{ shape: circle(30, 46, 23), rim: 5, cove: 7, drop: 0, tint: 'on' }] },
      ],
    );
    this.focusRing(circle(30, 46, 23), 5);
    place(this.seek, 66, 14, this.width - 128, 70);
    this.relayout = true;
  }
  read() {
    return this.playing ? 1 : 0;
  }
  get now() {
    return this.goal ?? (this.audio ? this.audio.currentTime : 0);
  }
  // Only the length of the song is read before anybody presses play.
  async load() {
    if (this.loading) return this.loading;
    return (this.loading = (async () => {
      let src = this.el.dataset.src;
      if (!src) return;
      const audio = (this.audio = new Audio());
      audio.preload = 'metadata';
      if (src.startsWith('data:'))
        try {
          src = this.songAddress = URL.createObjectURL(await (await fetch(src)).blob());
        } catch {
          /* the address itself works too */
        }

      if (/^(data|blob):/.test(this.el.dataset.src) || new URL(src, location.href).protocol !== 'file:') this.hear(src);
      const known = () => {
        if (isFinite(audio.duration) && audio.duration > 0) {
          this.duration = audio.duration;
          this.seek.max = Math.round(audio.duration);
          this.shownTime = '';
        }
      };
      audio.addEventListener('loadedmetadata', known);
      audio.addEventListener('durationchange', known);
      audio.addEventListener('seeked', () => {
        this.goal = undefined;
      });
      audio.addEventListener('ended', () => {
        this.playing = false;
        fire(this.el, 'ended', { time: this.duration });
        audio.currentTime = 0;
      });
      audio.addEventListener('error', () => console.warn('Bird UI: the song in data-src could not be loaded.'));
      audio.src = src;
    })());
  }
  /* The birds know the song before it plays: it is decoded and listened to in the background, well ahead of the first press.
     Playing then only starts the sound. A song that may not be read, from another site for example, gets a simple swaying. */
  async hear(src) {
    try {
      const bytes = await (await fetch(src)).arrayBuffer();
      await new Promise(done => setTimeout(done, 600));
      const Quiet = window.OfflineAudioContext || window.webkitOfflineAudioContext,
        song = await new Quiet(1, 1, SONG.sample).decodeAudioData(bytes),
        samples = song.getChannelData(0).slice(),
        other = song.numberOfChannels > 1 ? song.getChannelData(1) : null;
      if (other)
        for (let i = 0; i < samples.length && !this.retired; i++) {
          samples[i] = (samples[i] + other[i]) / 2;
          if (i % 200000 === 199999) await new Promise(done => setTimeout(done));
        }
      if (this.retired) return;
      this.kit.job(this, 'song', {
        order: 2,
        kind: 'song',
        data: () => ({ samples }),
        done: heard => {
          this.heard = heard;
          this.range = null;
        },
      });
    } catch {
      /* the swaying it is */
    }
  }
  async play() {
    this.playing = true;
    fire(this.el, 'play', { time: this.now });
    await this.load();
    if (!this.audio || !this.playing) {
      this.playing = !!this.audio && this.playing;
      return;
    }
    try {
      await this.audio.play();
    } catch (error) {
      if (error.name !== 'AbortError') {
        this.playing = false;
        fire(this.el, 'pause', { time: this.now });
      }
    }
  }
  pause() {
    this.playing = false;
    this.audio?.pause();
    fire(this.el, 'pause', { time: this.now });
  }
  jump(time) {
    if (!this.duration || !this.audio) return;
    const t = clamp(time, 0, this.duration - 0.05);
    this.goal = t;
    this.audio.currentTime = t;
    this.seek.value = Math.round(t);
    fire(this.el, 'seek', { time: t });
  }
  show(playing) {
    this.icon.innerHTML = playing
      ? '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M6.2 5v10M13.8 5v10"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.6v12.8a1 1 0 0 0 1.5.86l10.6-6.4a1 1 0 0 0 0-1.72L6.5 2.74A1 1 0 0 0 5 3.6z"/></svg>';
    this.mark(0, playing);
    this.el.setAttribute('aria-pressed', !!playing);
    this.el.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + this.title);
    const long = this.unit > 28 ? 10 : 0,
      x0 = 76 + long,
      x1 = this.width - 72 - long * 0.4,
      n = Math.max(4, Math.round((x1 - x0) / this.gap(0.62)));
    this.x0 = x0;
    this.x1 = x1;
    this.settle(
      Array.from({ length: n + 1 }, (_, i) => this.spot('w' + i, mix(x0, x1, i / n), 60, { glue: true, h: this.level[i] || 0 })),
      this.options(),
    );
  }
  // How loud each bird's part of the sound is right now, low notes on the left, 0 to 1.
  listen(n) {
    const heard = this.heard,
      B = SONG.bands,
      frames = heard ? heard.length / B : 0;
    if (!frames) return Array.from({ length: n }, (_, i) => 0.35 + 0.35 * Math.sin(this.kit.flock.time * (2 + i * 0.13) + i * 1.7));
    const part = (f, i) => {
      const a = (i / n) * B,
        b = ((i + 1) / n) * B;
      let sum = 0,
        all = 0;
      for (let k = Math.floor(a); k < b; k++) {
        const w = Math.min(k + 1, b) - Math.max(k, a);
        sum += heard[f * B + k] * w;
        all += w;
      }
      return sum / all / 255;
    };
    // Each bird follows its own notes: the quietest and the loudest moments of the song set its range.
    if (this.range?.length !== n)
      this.range = Array.from({ length: n }, (_, i) => {
        const all = [];
        for (let f = 0; f < frames; f += 5) all.push(part(f, i));
        all.sort((a, b) => a - b);
        return [all[Math.floor(all.length * 0.12)], all[Math.floor(all.length * 0.97)]];
      });
    const at = clamp(this.now * SONG.rate, 0, frames - 1.001),
      f = Math.floor(at);
    return this.range.map(([low, high], i) => {
      const v = mix(part(f, i), part(f + 1, i), at - f);
      return clamp((v - low) / Math.max(high - low, 0.12), 0, 1) * mix(0.45, 1, Math.min(1, v * 2.2));
    });
  }
  update(dt) {
    super.update(dt);
    // The song may wait until the page is there.
    if (this.visible && this.kit.drawn && !this.loading) this.load();
    const s = this.spots;
    if (!s) return;
    const still = this.kit.flock.reduced,
      now = this.now;
    const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'),
      text = clock(now) + '|' + clock(this.duration);
    if (text !== this.shownTime) {
      this.shownTime = text;
      const [a, b] = text.split('|');
      this.clock.firstChild.textContent = a;
      this.clock.lastChild.textContent = b;
      if (!this.dragging) this.seek.value = Math.round(now);
      this.seek.setAttribute('aria-valuetext', `${a} of ${b}`);
    }
    const n = s.length,
      loud = this.playing && this.visible ? this.listen(n) : null;
    let moving = this.shownStyle !== this.kit.styleName;
    this.shownStyle = this.kit.styleName;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1),
        sag = this.kit.styleName === 'clean' ? 8.9 : -3.5 * Math.sin(t * Math.PI),
        around = loud ? (loud[Math.max(i - 1, 0)] + 2 * loud[i] + loud[Math.min(i + 1, n - 1)]) / 4 : 0,
        goal = sag + (loud ? around * 30 - 4 : 0),
        old = this.level[i] ?? goal;
      let v = sag;
      if (!still) {
        const w = goal > old ? 15 : 9,
          x = old - goal,
          j = ((this.speed[i] ||= 0) + w * x) * dt,
          d = Math.exp(-w * dt);
        v = goal + (x + j) * d;
        this.speed[i] = (this.speed[i] - w * j) * d;
        if (Math.abs(v - goal) < 0.05 && !loud) {
          v = goal;
          this.speed[i] = 0;
        }
      } // a soft spring, never a jump
      if (v !== old) moving = true;
      this.level[i] = v;
      s[i].h = v;
      s[i].ground = Math.max(sag, 0);
    }
    const share = this.duration ? now / this.duration : 0;
    if (moving || loud) this.kit.lively = true;
    if (!moving && share === this.shownShare && this.drawnWidth === this.width) return;
    this.shownShare = share;
    this.drawnWidth = this.width;
    const points = [[this.x0 - 19, 54], ...s.map(p => [p.x, p.y - p.h * COS_VIEW + 1]), [this.x1 + 18, 54]];
    let path = `M${points[0]}`;
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[Math.max(i - 1, 0)],
        b = points[i],
        c = points[i + 1],
        d = points[Math.min(i + 2, points.length - 1)];
      path += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)},${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (d[0] - b[0]) / 6).toFixed(1)},${(c[1] - (d[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`;
    }
    // The part already played is drawn stronger and ends in a bead.
    const x = mix(points[0][0], points[points.length - 1][0], share);
    let k = 0;
    while (k < points.length - 2 && points[k + 1][0] < x) k++;
    const p = points[k],
      q = points[k + 1],
      u = clamp((x - p[0]) / (q[0] - p[0]), 0, 1);
    this.wire.setAttribute('d', path);
    this.played.setAttribute('d', path);
    if (this.kit.styleName === 'clean') {
      this.shadeLine.setAttribute('d', path);
      this.shineLine.setAttribute('d', path);
    }
    this.played.setAttribute('stroke-dasharray', `${(share * 100).toFixed(2)} 200`);
    this.bead.setAttribute('cx', x.toFixed(1));
    this.bead.setAttribute('cy', mix(p[1], q[1], u * u * (3 - 2 * u)).toFixed(1));
  }
}

// Something the flock can lift off the page and bring back: a face held by birds along its edges.
class Carried extends Control {
  makeFace(className, x, y, w, h) {
    this.cast = make('span', 'bird-cast', this.host);
    this.host.insertBefore(this.cast, this.el);
    place(this.cast, x, y, w, h);
    this.face = make('span', 'bird-face ' + className, this.host);
    this.words = make('span', 'bird-face-words', this.face);
    this.face.setAttribute('aria-hidden', 'true');
    this.host.insertBefore(this.face, this.el);
    this.fx = x;
    this.fy = y;
    this.fw = w;
    this.fh = h;
    place(this.face, x, y, w, h);
    this.pose = { x: 0, h: 0, tilt: 0, alpha: 1 };
    this.phase = 'home';
    this.clock = 0;
  }
  lifted(up) {
    if (up === this.up) return;
    this.up = up;
    if (up) this.kit.sky.appendChild(this.face);
    else {
      this.host.insertBefore(this.face, this.el);
      place(this.face, this.fx, this.fy, this.fw, this.fh);
    }
  }
  hold(grips, flying) {
    const p = this.pose,
      a = p.tilt,
      cx = this.fw / 2,
      cy = this.fh / 2;
    for (const s of this.spots || []) {
      const g = grips[s.key];
      if (!g) continue;
      const gx = g[0] - cx,
        gy = g[1] - cy;
      s.x = this.fx + cx + p.x + gx * Math.cos(a) - gy * Math.sin(a);
      s.y = this.fy + cy + gy * Math.cos(a);
      s.h = p.h - (gx * Math.sin(a)) / COS_VIEW;
      s.fly = flying;
      if (flying) {
        s.yaw = this.heading || 0;
        this.kit.lively = true;
      }
    }
  }
  drawFace() {
    const p = this.pose,
      t = `translate(${p.x.toFixed(2)}px,${(-p.h * COS_VIEW).toFixed(2)}px) rotate(${p.tilt.toFixed(4)}rad) scale(${(1 + p.h * 0.0004).toFixed(4)})`,
      key = t + p.alpha;
    if (this.up) {
      this.face.style.left = this.x + this.fx - this.kit.flock.view.left + 'px';
      this.face.style.top = this.y + this.fy - this.kit.flock.view.top + 'px';
    }
    if (key !== this.drawn) {
      this.drawn = key;
      this.face.style.transform = p.h || p.x || p.tilt ? t : 'none';
      this.face.style.opacity = p.alpha;
      // The shadow of the carried thing slides away over the page and gets paler with height.
      this.cast.style.transform = `translate(${(p.x + p.h * 0.4).toFixed(1)}px,${(p.h * 0.1 * SIN_VIEW).toFixed(1)}px)`;
      this.cast.style.opacity = clamp(p.h / 14, 0, 1) * clamp(1 - p.h / 520, 0, 1) * p.alpha;
    }
  }
  // Height at which the face is above the top edge of the window.
  get outOfSight() {
    return (Math.max(0, this.y - this.kit.flock.view.top) + this.height + 90) / COS_VIEW;
  }
}

class Hold extends Carried {
  constructor(kit, el) {
    const text = el.textContent.trim(),
      w = +el.dataset.width || 256;
    super(kit, el, w, 76);
    el.type = 'button';
    const shape = roundRect(0, 0, w, 60, 30);
    this.trace = make('span', 'bird-trace', this.host);
    place(this.trace, 0, 8, w, 60);
    this.makeFace('bird-hold-face', 0, 8, w, 60);
    // The whole nest is the button, so the whole nest is carried away.
    this.dress('face', [nest(shape, { rim: 6, seed: this.number, clean: { kind: 'button' } })], this.face, w, 60, [
      { name: 'bird-press', pieces: [{ shape, rim: 6, deep: 1.15, drop: 0 }] },
      filled(shape, 6, { tint: 'danger' }),
    ]);
    this.charge = this.lines.face.querySelector('.bird-mark');
    this.focusRing(roundRect(0, 8, w, 60, 30));
    this.words.textContent = text;
    this.held = false;
    this.progress = 0;
    this.el.setAttribute('aria-description', 'Press and hold until the birds have filled the button');
    const start = () => {
        if (!el.disabled && this.phase === 'home') this.held = true;
      },
      stop = () => {
        this.held = false;
      };
    this.on(el, 'pointerdown', e => {
      if (e.button) return;
      try {
        el.setPointerCapture(e.pointerId);
      } catch {}
      start();
    });
    for (const t of ['pointerup', 'pointercancel', 'blur', 'lostpointercapture']) this.on(el, t, stop);
    this.on(el, 'keydown', e => {
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start();
      if (e.key === ' ' || e.key === 'Enter') e.preventDefault();
    });
    this.on(el, 'keyup', stop);
    this.on(el, 'contextmenu', e => e.preventDefault());
  }
  read() {
    const n = this.phase === 'home' ? Math.round(this.progress * 40) : this.phase === 'gone' ? 0 : 40;
    return n;
  }
  show(n, before) {
    const each = Math.floor((this.fw - 52) / this.gap(0.6)),
      spots = [];
    this.grips = {};
    for (let i = 0; i <= each; i++)
      for (const row of [0, 1]) {
        const t = (i + row * 0.5) / (each + 0.5);
        if (t * 39 + 1 > n) continue;
        const key = 'b' + row + i,
          g = [26 + t * (this.fw - 52), row ? this.fh + 4 : -2];
        this.grips[key] = g;
        spots.push(this.spot(key, 0, 0, { glue: true }));
      }
    this.spots = spots;
    this.hold(this.grips, this.pose.h > 3);
    this.settle(spots, this.options(this.phase === 'home' ? { quick: 1 } : {}));
  }
  update(dt) {
    super.update(dt);
    const p = this.pose,
      still = this.kit.flock.reduced;
    this.clock += dt;
    const to = phase => {
      this.phase = phase;
      this.clock = 0;
      this.trace.style.opacity = phase === 'home' || phase === 'grab' ? 0 : 1;
    };
    if (this.phase === 'home') {
      this.progress = clamp(this.progress + (this.held ? dt / 1.4 : -dt / 0.4), 0, 1);
      if (this.progress >= 1) {
        this.held = false;
        to('grab');
        fire(this.el, 'confirm', { value: this.el.value });
        this.el.setAttribute('aria-busy', 'true');
      }
    } else if (this.phase === 'grab') {
      if (this.clock > (still ? 0.1 : 0.42)) {
        to('leave');
        this.way = Math.random() < 0.5 ? -1 : 1;
        this.top = this.outOfSight;
        this.heading = this.way * 1.2;
        if (!still) this.lifted(true);
      }
    } else if (this.phase === 'leave') {
      const T = clamp(0.95 + this.top / 1800, 1, 1.6),
        t = clamp(this.clock / T, 0, 1);
      if (still) p.alpha = 1 - t;
      else {
        p.h = this.top * Math.pow(t, 2.1);
        p.x = this.way * 190 * Math.pow(t, 2);
        p.tilt = this.way * 0.1 * Math.sin(t * 5) * (1 - t * 0.4);
      }
      if (t >= 1) {
        to('away');
        this.progress = 0;
      }
    } else if (this.phase === 'away') {
      if (this.clock > 1.1) {
        to('back');
        this.way = -this.way;
        this.heading = -this.way * 0.9;
        this.top = this.outOfSight;
      }
    } else if (this.phase === 'back') {
      const T = clamp(0.95 + this.top / 1900, 1, 1.6),
        t = clamp(this.clock / T, 0, 1),
        left = Math.pow(1 - t, 2.2);
      if (still) p.alpha = t;
      else {
        p.h = this.top * left;
        p.x = this.way * 170 * Math.pow(1 - t, 2.4);
        p.tilt = this.way * 0.07 * Math.sin((1 - t) * 6) * (1 - t);
      }
      if (t >= 1) {
        p.h = p.x = p.tilt = 0;
        p.alpha = 1;
        this.lifted(false);
        to('home');
        this.el.removeAttribute('aria-busy');
      }
    }
    const done = this.phase === 'home' ? this.progress : this.phase === 'back' ? 0 : 1;
    if (done !== this.charged) {
      this.charged = done;
      this.charge.style.clipPath = `inset(-3px ${((1 - done) * 100).toFixed(1)}% -3px -3px round 30px)`;
      this.charge.style.opacity = done ? 1 : 0;
      this.lines.face.classList.toggle('is-pressed', done > 0);
    }
    if (this.spots) {
      const yaws = this.phase === 'home' || this.phase === 'grab';
      this.hold(this.grips, p.h > 3);
      if (yaws) this.kit.lively = this.kit.lively || this.held;
    }
    this.drawFace();
  }
}

class Card extends Carried {
  constructor(kit, el) {
    super(kit, el, 380, 128);
    this.width = this.fit();
    this.size();
    el.type = 'button';
    el.classList.add('bird-native-card');
    this.notes = [...el.querySelectorAll('[data-note]')];
    if (!this.notes.length) this.notes = [el.cloneNode(true)];
    this.index = 0;
    this.makeFace('bird-card-face', 10, 30, this.width - 20, 92);
    this.reshape();
    this.write();
    this.on(el, 'pointerdown', e => {
      if (e.button || el.disabled || this.phase !== 'home') return;
      const x = e.clientX / kit.scale;
      this.grab = { x, id: e.pointerId, speed: 0, last: x, at: e.timeStamp };
      el.setPointerCapture(e.pointerId);
    });
    this.on(el, 'pointermove', e => {
      const g = this.grab;
      if (!g || g.id !== e.pointerId) return;
      const x = e.clientX / kit.scale,
        dt = Math.max(e.timeStamp - g.at, 1);
      g.speed = mix(g.speed, (x - g.last) / dt, 0.4);
      g.last = x;
      g.at = e.timeStamp;
      this.pull = x - g.x;
      if (Math.abs(this.pull) > 5) this.swiped = true;
    });
    const end = e => {
      const g = this.grab;
      if (!g) return;
      this.grab = null;
      if (e.type === 'pointerup' && (Math.abs(this.pull) > 90 || (Math.abs(g.speed) > 0.55 && Math.abs(this.pull) > 18)))
        this.dismiss(Math.sign(this.pull));
      else if (e.type !== 'pointerup') this.swiped = false;
      this.pull = 0;
    };
    this.on(el, 'pointerup', end);
    this.on(el, 'pointercancel', end);
    this.on(el, 'click', () => {
      if (this.swiped) {
        this.swiped = false;
        return;
      }
      this.dismiss(Math.random() < 0.5 ? -1 : 1);
    });
    this.on(el, 'keydown', e => {
      const way = { ArrowLeft: -1, ArrowRight: 1, Delete: 1, Backspace: -1 }[e.key];
      if (way) {
        e.preventDefault();
        this.dismiss(way);
      }
    });
    this.pull = 0;
  }
  fit() {
    return Math.round(clamp(this.space - 24 || 344, 240, 344));
  }
  // A card tied to a branch. The birds sit on the branch and carry both.
  reshape() {
    this.fw = this.width - 20;
    place(this.face, this.fx, this.fy, this.fw, this.fh);
    place(this.cast, this.fx, this.fy, this.fw, this.fh);
    this.dress(
      'face',
      [
        branch({
          from: [-13, -3],
          to: [this.fw + 13, -4],
          thick: [3.7, 2.2],
          bend: 1.6,
          twigs: 4,
          seed: this.number,
          ties: [0.16, 0.84],
          clean: { shape: roundRect(4, 0, this.fw - 8, this.fh - 5, 13), rim: 5, cove: 5, tint: 'face' },
        }),
      ],
      this.face,
      this.fw,
      this.fh,
    );
    this.focusRing(roundRect(0, 4, this.width, 122, 22), 0);
  }
  write() {
    const note = this.notes[this.index % this.notes.length];
    this.words.innerHTML = note.innerHTML;
    this.el.setAttribute('aria-label', 'Dismiss notification. ' + note.textContent.replace(/\s+/g, ' ').trim());
  }
  dismiss(way) {
    if (this.phase !== 'home' || this.el.disabled) return;
    this.phase = 'leave';
    this.clock = 0;
    this.way = way;
    this.startX = this.pose.x;
    this.startH = this.pose.h;
    this.heading = way * 1.35;
    fire(this.el, 'dismiss', { direction: way < 0 ? 'left' : 'right', index: this.index % this.notes.length });
  }
  read() {
    return 1;
  }
  show() {
    const n = Math.max(4, Math.round((this.fw - 20) / this.gap(1.5))),
      spots = [];
    this.grips = {};
    for (let i = 0; i < n; i++) {
      const x = 10 + ((i + 0.5 + jitter(i) * 0.22) / n) * (this.fw - 20);
      this.grips['n' + i] = [x, -3];
      spots.push(this.spot('n' + i, 0, 0, { glue: true }));
    }
    this.rest = spots.map(s => s.yaw);
    this.spots = spots;
    this.hold(this.grips, this.pose.h > 3);
    this.settle(spots, this.options());
  }
  update(dt) {
    super.update(dt);
    const p = this.pose,
      { view, reduced: still } = this.kit.flock;
    this.clock += dt;
    const run = (this.way > 0 ? view.width - (this.x - view.left) : this.x - view.left + this.width) + 80;
    if (this.phase === 'home') {
      if (!still) {
        p.x = this.grab ? this.pull : follow(p.x, 0, 16, dt);
        p.h = this.grab ? follow(p.h, Math.min(Math.abs(this.pull) * 0.32, 34), 18, dt) : follow(p.h, 0, 16, dt);
        p.tilt = follow(p.tilt, this.grab ? clamp(this.pull * 0.0006, -0.07, 0.07) : 0, 16, dt);
        if (Math.abs(p.x) + p.h < 0.15) p.x = p.h = p.tilt = 0;
        if (p.h > 3) this.heading = p.x > 0 ? 1.2 : -1.2;
      }
      this.lifted(p.h > 0);
    } else if (this.phase === 'leave') {
      this.lifted(true);
      const T = clamp(0.65 + run / 1700, 0.8, 1.6),
        t = clamp(this.clock / T, 0, 1);
      if (still) p.alpha = 1 - t;
      else {
        p.x = this.startX + this.way * run * (0.18 * t + 0.82 * Math.pow(t, 2.2));
        p.h = this.startH + 130 * ease(0, 0.8, t) + 60 * t * t;
        p.tilt = this.way * (0.07 * (1 - t) + 0.05 * Math.sin(t * 6));
      }
      if (t >= 1) {
        this.phase = 'away';
        this.clock = 0;
      }
    } else if (this.phase === 'away') {
      if (this.clock > 0.45) {
        this.index++;
        this.write();
        fire(this.el, 'arrive', { index: this.index % this.notes.length });
        this.phase = 'back';
        this.clock = 0;
        this.way = -this.way;
        this.heading = -this.way * 1.25;
      }
    } else if (this.phase === 'back') {
      const T = clamp(0.75 + run / 1600, 0.9, 1.7),
        t = clamp(this.clock / T, 0, 1);
      if (still) {
        p.x = p.h = p.tilt = 0;
        p.alpha = t;
      } else {
        p.x = this.way * run * Math.pow(1 - t, 2.3);
        p.h = 170 * Math.pow(1 - t, 1.5) * (1 - 0.3 * Math.sin(t * Math.PI));
        p.tilt = this.way * 0.05 * Math.sin((1 - t) * 7) * (1 - t);
      }
      if (t >= 1) {
        p.x = p.h = p.tilt = 0;
        p.alpha = 1;
        this.phase = 'home';
      }
    }
    if (this.spots) {
      this.hold(this.grips, p.h > 3);
      if (p.h <= 3)
        this.spots.forEach((s, i) => {
          s.yaw = this.rest[i];
        });
    }
    this.drawFace();
  }
}

/* The flock picker: a nest for each flock with a few of its birds. The chosen flock takes over every control. */
class Flocks extends Control {
  constructor(kit, box) {
    const radios = [...box.querySelectorAll('input[type=radio]')];
    super(kit, box, 640, 116);
    this.host.classList.add('is-many');
    box.classList.remove('bird-native');
    this.radios = radios;
    Object.assign(box.style, { position: 'absolute', inset: 0, margin: 0, padding: 0, border: 0 });
    if (!box.getAttribute('role')) box.setAttribute('role', 'radiogroup');
    this.width = this.fit();
    this.size();
    this.moss = make('span', 'bird-moss is-round', this.host);
    this.host.insertBefore(this.moss, box);
    this.parts = radios.map(r => {
      const label = r.closest('label'),
        text = label.textContent.trim();
      label.textContent = '';
      label.className = 'bird-flock-part';
      r.classList.add('bird-native');
      label.appendChild(r);
      make('span', 'bird-flock-name', label).textContent = text;
      if (themeName(r.value) === kit.themeName) r.checked = true;
      return label;
    });
    this.reshape();
    this.on(box, 'change', e => {
      if (e.target.name && radios.includes(e.target)) kit.theme(e.target.value);
    });
  }
  fit() {
    const n = this.radios.length,
      room = this.space - 24 || 640;
    this.across = clamp(Math.floor(room / 96), 2, n);
    if (this.across < n) this.across = Math.ceil(n / Math.ceil(n / this.across));
    this.part = Math.floor(clamp(room / this.across, 84, 122));
    this.height = Math.ceil(n / this.across) * 130 - 16;
    return this.part * this.across;
  }
  corner(i) {
    return [((i % this.across) + 0.5) * this.part, 38 + Math.floor(i / this.across) * 130];
  }
  reshape() {
    this.size();
    this.dress(
      'nest',
      this.radios.map((r, i) => nest(circle(...this.corner(i), 31), { rim: 5.5, seed: this.number * 3 + i })),
      this.host,
      this.width,
      this.height,
      this.radios.map((r, i) => filled(circle(...this.corner(i), 31), 5.5)),
    );
    this.parts.forEach((p, i) => {
      const [x, y] = this.corner(i);
      place(p, x - this.part / 2, y - 38, this.part, 114);
    });
  }
  read() {
    return this.radios.findIndex(r => r.checked);
  }
  get disabled() {
    return this.radios.every(r => r.disabled);
  }
  show(index, before) {
    this.parts.forEach((p, i) => {
      p.classList.toggle('is-on', i === index);
      this.mark(i, i === index);
    });
    let picked = false;
    const spots = [],
      places = {
        1: [[0, 0]],
        2: [
          [-9, -7],
          [9, 5],
        ],
        3: [
          [-11, -7],
          [11, -6],
          [0, 6],
        ],
        4: [
          [0, -13],
          [-13, -2],
          [13, -1],
          [0, 9],
        ],
      };
    this.radios.forEach((r, i) => {
      const theme = THEMES[themeName(r.value)],
        [cx, cy] = this.corner(i);
      theme.sample.forEach((species, k) => {
        const [x, y] = places[theme.sample.length][k],
          j = jitter(i * 7 + k);
        spots.push(
          this.spot(i + '.' + k, cx + x, cy + y + theme.room * 0.36, {
            species,
            yaw: (k % 2 ? -1 : 1) * (theme.ring ? 0.95 : mix(...theme.turn, 0.35 + 0.35 * Math.abs(j))),
          }),
        );
      });
    });
    if (index >= 0) {
      const [x, y] = this.corner(index);
      place(this.moss, x - 31, y - 31, 62, 62);
      this.moss.style.opacity = 1;
      if (before !== undefined && before !== index) {
        this.sow(this.pinch(x, y + 6, 19, 16));
        picked = true;
      }
    }
    this.settle(spots, this.flockOptions ? ((this.flockOptions = null), {}) : {});
    if (picked) this.invite(b => b.spot.key.startsWith(index + '.'));
  }
}

// The style switch: a small two-way nest between two words. The flock sits on the side of the style in use.
class Styles extends Control {
  constructor(kit, box) {
    const radios = [...box.querySelectorAll('input[type=radio]')].slice(0, 2);
    super(kit, box, 256, 54);
    this.radios = radios;
    box.classList.remove('bird-native');
    Object.assign(box.style, { position: 'absolute', inset: 0, margin: 0, padding: 0, border: 0 });
    if (!box.getAttribute('role')) box.setAttribute('role', 'radiogroup');
    this.addNest(roundRect(74, 0, 108, 54, 27), 5, [
      { name: 'bird-thumb', pieces: [{ shape: circle(101, 27, 22), kind: 'tile', tint: 'tileOn' }] },
    ]);
    this.pad = make('span', 'bird-pad', this.host);
    this.host.insertBefore(this.pad, box);
    place(this.pad, 74, 0, 54, 54);
    this.parts = radios.map((r, i) => {
      const label = r.closest('label'),
        text = label.textContent.trim();
      label.textContent = '';
      label.className = 'bird-style-part' + (i ? ' is-second' : '');
      place(label, i * 128, 0, 128, 54);
      r.classList.add('bird-native');
      label.appendChild(r);
      make('span', 'bird-flock-name', label).textContent = text;
      if (styleName(r.value) === kit.styleName) r.checked = true;
      return label;
    });
    this.on(box, 'change', e => {
      if (radios.includes(e.target)) kit.style(e.target.value);
    });
  }
  read() {
    return this.radios.findIndex(r => r.checked);
  }
  get disabled() {
    return this.radios.every(r => r.disabled);
  }
  show(index) {
    this.parts.forEach((p, i) => p.classList.toggle('is-on', i === index));
    const x = index > 0 ? 54 : 0,
      cx = 101 + x;
    this.lines.nest.querySelector('.bird-thumb').style.transform = this.pad.style.transform = `translateX(${x}px)`;
    if (this.changed) this.sow(this.pinch(cx, 31, 19, 22));
    this.settle(this.huddle(index > 0 ? 'r' : 'l', cx, 27, 22), this.options());
  }
}

/* ---- 7. The kit ---- */

const KINDS = {
  toggle: Toggle,
  check: Check,
  radio: Radio,
  slider: Slider,
  segment: Segment,
  password: Password,
  stepper: Stepper,
  rating: Rating,
  like: Like,
  loading: Loading,
  music: Music,
  hold: Hold,
  card: Card,
  flocks: Flocks,
  styles: Styles,
};
const BY_TYPE = {
  checkbox: 'check',
  radio: 'radio',
  range: 'slider',
  password: 'password',
  number: 'stepper',
  progress: 'loading',
  button: 'hold',
  submit: 'hold',
};

const kit = {
  version: '2.0',
  controls: [],
  jobs: [],
  flock: null,
  stage: null,
  themeName: 'songbirds',
  themes: Object.keys(THEMES),
  styleName: 'nest',
  styles: STYLES,
  quality: 3,
  scale: 1, // the size of the controls, and what getBoundingClientRect makes of it: older browsers leave a zoom out
  reported: 1,
  thrift: 1,
  lively: false, // quality: 3 full, 2 simpler shadows and slightly smaller flocks, 1 the least
  start(options = {}) {
    const { theme = 'songbirds', style = 'nest', shy = true, size = 'auto', root = document } = options;
    if (!this.flock) {
      this.addSheet();
      this.hire();
      const flock = (this.flock = new Flock()),
        { signal } = (this.life = new AbortController());
      flock.shy = !!shy;
      flock.watch(signal);
      this.sky = make('div', 'bird-sky', document.body);
      this.sky.setAttribute('aria-hidden', 'true');
      this.calm = matchMedia('(prefers-reduced-motion: reduce)');
      this.system = matchMedia('(prefers-color-scheme: dark)');
      this.system.addEventListener(
        'change',
        () => {
          if (this.wanted === 'auto') this.theme('auto');
        },
        { signal },
      );
      this.narrow = matchMedia('(max-width: 480px)');
      this.narrow.addEventListener('change', () => this.size(this.wantedSize), { signal });
      const seen = () => {
        this.lastTouch = this.flock.time;
      };
      addEventListener(
        'pointermove',
        e => {
          const p = this.flock.pointer;
          p.cx = e.clientX;
          p.cy = e.clientY;
          p.moved = this.flock.time;
          seen();
        },
        { passive: true, signal },
      );
      addEventListener('keydown', seen, { signal });
      document.addEventListener(
        'pointerleave',
        () => {
          this.flock.pointer.moved = -9;
        },
        { signal },
      );
      this.wanted = theme;
      this.styleName = document.documentElement.dataset.birdStyle = styleName(style);
      this.dressPage(this.resolve(theme));
      this.size(size);

      const remeasure = () => {
        this.dirty = this.refit = true;
      };
      addEventListener('resize', remeasure, { signal });
      this.observer = new ResizeObserver(remeasure);
      this.observer.observe(document.body);
      this.dirty = true;
      this.last = this.lastDraw = this.lastStep = performance.now();
      this.lastTouch = 0;
      this.count = 0;
      this.starting = true;
      this.next = requestAnimationFrame(t => this.frame(t));
      setTimeout(() => {
        if (this.flock !== flock) return;
        this.starting = false;
        try {
          this.stage = new Stage(this.flock);
        } catch (error) {
          console.warn('Bird UI: no WebGL here, the controls work without birds.');
          document.documentElement.classList.add('bird-none');
          return;
        }
        this.dirty = true;
        this.stage.build();
      });
    } else {
      // Already running: only change what was asked for.
      if (options.theme !== undefined) this.theme(theme);
      if (options.style !== undefined) this.style(style);
      if (options.shy !== undefined) this.shy(shy);
      if (options.size !== undefined) this.size(size);
    }
    this.refresh(root);
    return this;
  },
  // Sends everybody home: the canvas, the nests and the listeners go, the plain controls stay with their values.
  stop() {
    if (!this.flock) return this;
    this.life.abort();
    this.observer.disconnect();
    cancelAnimationFrame(this.next);
    clearTimeout(this.swapping);
    for (const c of [...this.controls]) c.retire();
    this.stage?.dispose();
    this.sky.remove();
    this.dropSheet();
    this.dismissHelpers();
    const root = document.documentElement;
    for (const name of [...root.style]) if (name.startsWith('--bird-')) root.style.removeProperty(name);
    for (const name of ['birdTheme', 'birdStyle', 'birdSwap']) delete root.dataset[name];
    root.classList.remove('bird-none');
    Object.assign(this, {
      controls: [],
      jobs: [],
      flock: null,
      stage: null,
      drawn: false,
      quality: 3,
      scale: 1,
      reported: 1,
      thrift: 1,
      lively: false,
      judged: 0,
    });
    return this;
  },
  // A constructed sheet is allowed even where a page forbids style elements.
  addSheet() {
    try {
      this.sheet = new CSSStyleSheet();
      this.sheet.replaceSync(KIT_CSS);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, this.sheet];
    } catch {
      this.sheet = document.head.appendChild(Object.assign(document.createElement('style'), { textContent: KIT_CSS }));
    }
  },
  dropSheet() {
    if (this.sheet instanceof CSSStyleSheet) document.adoptedStyleSheets = document.adoptedStyleSheets.filter(s => s !== this.sheet);
    else this.sheet.remove();
  },
  // Shy birds keep away from a mouse that comes close. With no argument it returns whether they are.
  shy(on) {
    if (on === undefined) return !!this.flock?.shy;
    if (this.flock) this.flock.shy = !!on;
    return this;
  },
  /* How large everything is: 1 is the size the kit was drawn for. 'auto' makes it smaller on narrow screens. Text keeps its size
     and what a finger has to hit stays large enough. */
  size(value) {
    if (value === undefined) return this.scale;
    if (!this.flock) return this;
    this.wantedSize = value;
    let scale = value === 'auto' ? (this.narrow.matches ? 0.82 : 1) : clamp(+value || 1, 0.6, 1.5);
    if (!CSS.supports('zoom', '0.5')) scale = 1;
    if (scale === this.scale) return this;
    this.scale = scale;
    const set = document.documentElement.style;
    for (const [name, length] of [
      ['size', scale],
      ['least-text', scale < 1 ? 16 / scale + 'px' : ''],
      ['least-touch', scale < 1 ? 44 / scale + 'px' : ''],
    ])
      set.setProperty('--bird-' + name, length);
    const probe = make('span', 'bird-ui', document.body);
    probe.style.cssText = 'position:absolute;width:100px;height:1px;margin:0';
    this.reported = probe.getBoundingClientRect().width / 100;
    probe.remove();
    this.dirty = this.refit = this.flock.changed = true;
    return this;
  },
  refresh(root = document) {
    const found = [...root.querySelectorAll('[data-birds]')];
    if (root.matches?.('[data-birds]')) found.push(root);
    for (const el of found) {
      if (this.controls.some(c => c.el === el)) continue;
      const kind = el.dataset.birds || BY_TYPE[el.type || el.tagName.toLowerCase()] || 'check';
      if (KINDS[kind]) this.controls.push(new KINDS[kind](this, el));
    }
    this.dirty = true;
    return this;
  },
  resolve(name) {
    return name === 'auto' ? (this.system.matches ? 'crows' : 'songbirds') : themeName(name);
  },
  // The colors of the theme, for the kit and for the page around it.
  dressPage(name) {
    const root = document.documentElement;
    this.themeName = name;
    this.flock.theme = THEMES[name];
    this.flock.bag = [];
    root.dataset.birdTheme = name;
    const t = THEMES[name],
      colors = {
        asleep: '',
        glow: '',
        ...t.css,
        rail: t.clean.glaze,
        'rail-on': t.clean.level || t.clean['on-pool'],
        clay: t.clean.clay,
        ...(this.styleName === 'clean' ? t.clean : {}),
      };
    for (const key in colors) root.style.setProperty('--bird-' + key, colors[key]);
  },
  // Nests or ceramic. Only the containers change: every bird stays where it is and every value stays what it is.
  style(name) {
    if (name === undefined) return this.styleName;
    name = styleName(name);
    if (name === this.styleName) return this;
    this.styleName = name;
    const root = document.documentElement;
    root.dataset.birdStyle = name;
    root.dataset.birdSwap = '';
    clearTimeout(this.swapping);
    this.swapping = setTimeout(() => {
      delete root.dataset.birdSwap;
    }, 420);
    this.dressPage(this.themeName);
    this.flock.changed = true;
    for (const c of this.controls) {
      c.repaint();
      if (c instanceof Styles) for (const r of c.radios) r.checked = styleName(r.value) === name;
    }
    root.dispatchEvent(new CustomEvent('birdstyle', { detail: { style: name } }));
    return this;
  },
  theme(name) {
    if (name === undefined) return this.themeName;
    this.wanted = name;
    name = this.resolve(name);
    if (name === this.themeName) return this;
    this.dressPage(name);
    const flock = this.flock;
    // One flock leaves toward one side while the other arrives from the opposite one.
    const side = Math.random() < 0.5 ? -1 : 1,
      kind = flock.chooseKind(''),
      angle = random(0, TAU),
      exitAngle = (side > 0 ? 0 : Math.PI) + random(-0.45, 0.45);
    // Two controls in each frame, so that no frame has to call in everybody. The first frames belong to the new colors of the page.
    let turn = 4;
    for (const c of this.controls) {
      if (c instanceof Flocks) {
        c.repaint();
        for (const r of c.radios) r.checked = themeName(r.value) === name;
        continue;
      }
      c.changeFlock({ kind, angle, exitAngle, enterSide: -side, grand: true }, c.visible ? turn++ >> 1 : 0);
      c.repaint();
    }
    document.documentElement.dispatchEvent(new CustomEvent('birdtheme', { detail: { theme: name } }));
    return this;
  },
  /* Painting the nests and listening to a song happen in background threads, so they never hold up a frame. Without such
     threads the same work is cut into short pieces and done between frames. order: 0 comes first, 3 waits for a quiet moment. */
  job(owner, name, job) {
    this.drop(owner, name);
    this.jobs.push({ owner, name, ...job });
    this.jobs.sort((a, b) => a.order - b.order);
    this.assign();
  },
  drop(owner, name) {
    this.jobs = this.jobs.filter(j => j.owner !== owner || j.name !== name);
  },
  hire() {
    this.helpers = [];
    if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') return;
    try {
      this.threadAddress = URL.createObjectURL(new Blob([THREAD()], { type: 'text/javascript' }));
      for (let n = navigator.hardwareConcurrency > 5 ? 2 : 1; n > 0; n--) {
        const h = { worker: new Worker(this.threadAddress), job: null };
        h.worker.onmessage = e => {
          if (h.job) h.job.result = e.data;
          h.job = null;
          this.assign();
        };
        // Without threads, for example because the page forbids them, the same work is done between frames.
        h.worker.onerror = e => {
          e.preventDefault();
          this.dismissHelpers();
        };
        this.helpers.push(h);
      }
    } catch {
      this.dismissHelpers();
    }
  },
  dismissHelpers() {
    for (const h of this.helpers || []) h.worker.terminate();
    this.helpers = [];
    for (const j of this.jobs) if (!j.result) j.sent = false;
    if (this.threadAddress) URL.revokeObjectURL(this.threadAddress);
    this.threadAddress = null;
  },
  assign() {
    for (const h of this.helpers || [])
      if (!h.job) {
        const j = this.jobs.find(j => !j.sent && (j.order < 3 || (this.drawn && this.flock.inAir < 9)));
        if (!j) return;
        j.sent = true;
        h.job = j;
        const data = j.kind === 'song' ? j.data() : pack(j.data());
        h.worker.postMessage({ kind: j.kind, data }, j.kind === 'song' ? [data.samples.buffer] : []);
      }
  },
  // Hang up what is finished, only a little in each frame while birds are flying.
  collect() {
    const flying = this.flock.inAir > 8,
      end = performance.now() + (!this.drawn ? 9 : flying ? 1.5 : 5);
    let left = !this.drawn ? 99 : flying ? 1 : 4;
    if (this.helpers.length) {
      this.assign();
      while (left-- > 0 && performance.now() < end) {
        const j = this.jobs.find(j => j.result);
        if (!j) return;
        this.jobs = this.jobs.filter(q => q !== j);
        j.done(j.result);
      }
      return;
    }
    while (this.jobs.length && performance.now() < end) {
      const j = this.jobs[0];
      if (j.order > 2 && (flying || !this.drawn)) return;
      j.work ??= j.kind === 'song' ? listenTo(j.data()) : paintOrder(j.data());
      const step = j.work.next();
      if (step.done) {
        this.jobs = this.jobs.filter(q => q !== j);
        j.done(step.value);
      }
    }
  },

  /* Slow frames make the shadows simpler and the flocks a little smaller. The picture itself always stays sharp. Only frames
     with birds in the air count, compared with the pace of the screen itself: a few late ones in a short time are enough. */
  judge(gap) {
    if (gap > 120 || document.hidden || this.flock.time < 2.5 || (!this.helpers.length && this.jobs.some(j => j.order < 3))) return;
    if (!this.lively && !this.flock.inAir) {
      this.screenPace = Math.min(Math.max(this.screenPace ? mix(this.screenPace, gap, 0.05) : 16.7, 6), 34);
      return;
    }
    if (this.flock.inAir < 8) return;
    const pace = Math.max(this.screenPace || 16.7, 15);
    this.late = (this.late || 0) * 0.985 + (gap > pace * 1.35 ? 1 : 0);
    this.judged = (this.judged || 0) + 1;
    if (this.judged > 20 && this.quality > 1 && this.late > 3.4) this.setQuality(this.quality - 1);
  },
  setQuality(q) {
    this.quality = q;
    this.thrift = [1, 1.32, 1.06, 1][q];
    this.stage.softShadows = q > 2;
    this.stage.samples = q > 1 ? 4 : 2;
    this.stage.light = q < 3;
    this.flock.breath = q > 1;
    this.late = 0;
    this.judged = -40;
  },

  frame(now) {
    this.next = requestAnimationFrame(t => this.frame(t));
    const gap = now - this.last,
      dt = clamp(gap / 1000, 0, 0.05),
      flock = this.flock,
      stage = this.stage;
    this.last = now;
    this.count++;
    this.collect();
    let moved = false;
    if (stage) {
      if (this.dirty) stage.measure();
      moved = stage.place();
    }
    // Places on the page only change with the layout, so they are looked up now and then and not in every frame.
    if (this.dirty || this.count % 10 === 0) {
      this.controls = this.controls.filter(c => {
        if (c.host.isConnected) return true;
        c.retire();
        return false;
      });
      for (const c of this.controls) c.measure();
    }
    this.dirty = false;
    flock.reduced = this.calm.matches;
    const { scale } = this;
    Object.assign(flock.view, {
      left: window.scrollX / scale,
      top: window.scrollY / scale,
      width: window.innerWidth / scale,
      height: window.innerHeight / scale,
      scale,
    });
    const p = flock.pointer;
    if (p.cx !== undefined) {
      p.x = (p.cx + window.scrollX) / scale;
      p.y = (p.cy + window.scrollY) / scale;
    }
    for (const c of this.controls) c.move();
    this.refit = false;
    if (this.starting || (stage && !stage.ready)) return;
    // While nothing flies, a settled flock is looked after 30 times a second and only drawn when a bird has moved.
    this.judge(gap);
    this.owed = Math.min((this.owed || 0) + dt, 0.05);
    const rushed = this.lively || flock.busy || moved;
    this.lively = false;
    for (const c of this.controls)
      if (c.shown) c.update(dt);
      else if (c.birds.length) {
        for (const b of c.birds) {
          b.home = null;
          b.mode = 'gone';
        }
        c.birds = [];
        c.state = undefined;
      }
    if (rushed || this.lively || flock.changed || now - this.lastStep > 30) {
      flock.pace = flock.time - this.lastTouch > 25 ? 2.5 : 1;
      flock.step(this.owed);
      this.owed = 0;
      this.lastStep = now;
      if (stage && stage.setLight(flock.theme, 1 - Math.exp(-dt * 4.5), this.styleName === 'clean' ? 1 : 0, 1 - Math.exp(-dt * 12)))
        flock.changed = this.lively = true;
      if (stage && flock.changed) {
        flock.changed = false;
        stage.draw();
        this.draws = (this.draws || 0) + 1;
      }
    }
    if (!this.drawn && !this.jobs.some(j => j.order === 0)) {
      this.drawn = true;
      document.documentElement.dispatchEvent(new CustomEvent('birds-ready'));
    }
  },
};

export { Control, KINDS, jitter, kit, make, place };
