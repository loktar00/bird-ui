import * as THREE from 'three';
import { SEED_SIZE, THEMES, clamp, mix } from './themes.js';
import { buildBirdGeometry } from './geometry.js';
import {
  BATH_FRAGMENT,
  BATH_VERTEX,
  BIRD_FRAGMENT,
  BIRD_VERTEX,
  BIT_FRAGMENT,
  BIT_VERTEX,
  COS_VIEW,
  SHADOW_FRAGMENT,
  SHADOW_VERTEX,
  SIN_VIEW,
} from './shaders.js';
import { MAX_BIRDS, MAX_BITS, MAX_GRAINS, TAU, ease } from './flock.js';

/* ---- 4. The stage: one transparent canvas laid over the page ---- */

class Stage {
  constructor(flock) {
    this.flock = flock;
    this.margin = 140;
    this.softShadows = true;
    this.fine = true; // the finer mesh for birds of middle size
    this.samples = 4;
    this.baths = [];
    this.ready = false;
    this.lost = false;
    const canvas = (this.canvas = document.createElement('canvas'));
    canvas.className = 'bird-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    // Next to <body>, not inside it, so no style of the page can trap it.
    document.documentElement.appendChild(canvas);
    const renderer = (this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    }));
    renderer.setClearColor(0, 0);
    renderer.autoClear = true;
    renderer.info.autoReset = true;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.debug.onShaderError = (gl, program, vertex, fragment) =>
      console.error('Bird UI shader', gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment));
    canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      this.lost = true;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.lost = false;
      flock.changed = true;
    });
    this.camera = new THREE.Camera();
    this.scene = new THREE.Scene();
    const color = () => ({ value: new THREE.Vector3() });
    this.uniforms = {
      uView: { value: new THREE.Vector4(0, 0, 1, 1) },
      uTilt: { value: new THREE.Vector2(SIN_VIEW, COS_VIEW) },
      uNight: { value: 0 },
      uKey: color(),
      uSky: color(),
      uBounce: color(),
      uShade: color(),
      uStone: color(),
      uFill: color(),
      uLine: color(),
      uPool: color(),
      uFlat: { value: 0 },
    };
    this.setLight(flock.theme, 1);
    const blending = {
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    };
    this.birdMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: BIRD_VERTEX,
      fragmentShader: BIRD_FRAGMENT,
      uniforms: this.uniforms,
      side: THREE.DoubleSide,
      ...blending,
    });
    const flat = { glslVersion: THREE.GLSL3, side: THREE.DoubleSide, depthWrite: false, ...blending };
    this.shadowMaterial = new THREE.RawShaderMaterial({
      ...flat,
      vertexShader: SHADOW_VERTEX,
      fragmentShader: SHADOW_FRAGMENT,
      uniforms: this.uniforms,
      depthTest: false,
    });
    this.bitMaterial = new THREE.RawShaderMaterial({
      ...flat,
      vertexShader: BIT_VERTEX,
      fragmentShader: BIT_FRAGMENT,
      uniforms: this.uniforms,
    });
    this.bathMaterial = () =>
      new THREE.RawShaderMaterial({
        ...flat,
        vertexShader: BATH_VERTEX,
        fragmentShader: BATH_FRAGMENT,
        depthWrite: true,
        depthFunc: THREE.AlwaysDepth,
        uniforms: {
          ...this.uniforms,
          uSpot: { value: new THREE.Vector4() },
          uSamples: { value: 4 },
          uWater: { value: new THREE.Vector4() },
          uRings: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 9, 0)) },
        },
      });
  }
  // The light glides from one theme to the next. Returns true while it is still on its way.
  setLight(theme, step, flat = 0, flatStep = 1) {
    const u = this.uniforms,
      light = theme.light;
    let left = 0;
    const near = (v, goal) => {
      const d = goal - v;
      left = Math.max(left, Math.abs(d));
      return Math.abs(d) < 0.002 ? goal : v + d * step;
    };
    for (const [name, goal] of [
      ['uKey', light.key],
      ['uSky', light.sky],
      ['uBounce', light.bounce],
      ['uShade', light.shade],
      ['uStone', light.stone],
      ['uFill', theme.flat.fill],
      ['uLine', theme.flat.line],
      ['uPool', theme.flat.water],
    ]) {
      const v = u[name].value;
      v.set(near(v.x, goal[0]), near(v.y, goal[1]), near(v.z, goal[2]));
    }
    u.uNight.value = near(u.uNight.value, light.night);
    const f = flat - u.uFlat.value;
    left = Math.max(left, Math.abs(f));
    u.uFlat.value = Math.abs(f) < 0.01 ? flat : u.uFlat.value + f * flatStep;
    return left > 0;
  }
  // Small birds use a lighter mesh than large or zoomed-in ones. One step per task, so the page stays responsive.
  async build() {
    const rest = () => new Promise(done => setTimeout(done));
    this.batches = [];
    for (const level of [0, 1, 2]) {
      await rest();
      this.batches.push(this.birdBatch(level));
    }
    this.shadows = this.shadowBatch();
    this.bits = this.bitBatch();
    await rest();
    await this.compile();
    this.flock.changed = true;
  }
  birdBatch(level) {
    const source = buildBirdGeometry(level),
      geometry = new THREE.InstancedBufferGeometry();
    for (const k of 'ABCD') geometry.setAttribute('a' + k, new THREE.BufferAttribute(source[k], 4));
    geometry.setIndex(new THREE.BufferAttribute(source.index, 1));
    return this.batch(geometry, 10, this.birdMaterial, 3, level === 2 ? 300 : MAX_BIRDS);
  }
  square() {
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute('aA', new THREE.BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    return geometry;
  }
  shadowBatch() {
    return this.batch(this.square(), 2, this.shadowMaterial, 1, MAX_BIRDS);
  }
  bitBatch() {
    return this.batch(this.square(), 2, this.bitMaterial, 2, MAX_BITS + MAX_GRAINS);
  }
  batch(geometry, slots, material, order, most) {
    const data = new Float32Array(most * slots * 4),
      buffer = new THREE.InstancedInterleavedBuffer(data, slots * 4, 1);
    buffer.setUsage(THREE.DynamicDrawUsage);
    for (let k = 0; k < slots; k++) geometry.setAttribute('i' + k, new THREE.InterleavedBufferAttribute(buffer, 4, k * 4));
    geometry.instanceCount = 0;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    this.scene.add(mesh);
    return { data, buffer, geometry, stride: slots * 4, count: 0, mesh, most };
  }
  // The birdbath has a shader of its own, compiled only on pages that use it.
  addBath() {
    const bath = {
      x: 0,
      y: 0,
      level: 3,
      time: 0,
      lively: 0,
      spring: 0,
      shown: false,
      ready: false,
      rings: Array.from({ length: 8 }, () => [0, 0, 9, 0]),
      next: 0,
    };
    this.baths.push(bath);
    return bath;
  }
  buildBath(bath) {
    bath.building = true;
    const geometry = this.square();
    geometry.instanceCount = 1;
    const mesh = (bath.mesh = new THREE.Mesh(geometry, this.bathMaterial()));
    mesh.frustumCulled = false;
    mesh.renderOrder = 0;
    const alone = new THREE.Scene();
    alone.add(mesh);
    const done = () => {
      this.scene.add(mesh);
      bath.ready = true;
      this.flock.changed = true;
    };
    this.renderer.compileAsync ? this.renderer.compileAsync(alone, this.camera).then(done) : done();
  }
  async compile() {
    for (const b of [...this.batches, this.shadows, this.bits]) b.geometry.instanceCount = 1;
    if (this.renderer.compileAsync) await this.renderer.compileAsync(this.scene, this.camera);
    this.ready = true;
  }

  dispose() {
    this.lost = true;
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }

  // The canvas scrolls with the page and is only a little taller than the window.
  measure() {
    this.canvas.style.display = 'none';
    const root = document.documentElement;
    this.pageHeight = Math.max(root.scrollHeight, window.innerHeight);
    this.pageWidth = root.clientWidth;
    this.canvas.style.display = '';
    const width = this.pageWidth,
      height = Math.min(window.innerHeight + this.margin * 2, this.pageHeight),
      dpr = window.devicePixelRatio || 1;
    if (width !== this.width || height !== this.height || dpr !== this.dpr) {
      this.width = width;
      this.height = height;
      this.dpr = dpr;
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(width, height);
    }
    this.top = -1;
    this.flock.changed = true;
  }
  place() {
    const top = Math.round(clamp(window.scrollY - this.margin, 0, Math.max(0, this.pageHeight - this.height)));
    if (top === this.top) return false;
    this.top = top;
    this.flock.changed = true;
    this.canvas.style.transform = `translate3d(0,${top}px,0)`;
    return true;
  }

  draw() {
    if (!this.ready || this.lost) return;
    const u = this.uniforms,
      shadow = this.shadows;
    u.uView.value.set(0, this.top, this.width, this.height);
    for (const b of this.batches) b.count = 0;
    shadow.count = 0;
    this.drawBits();
    this.drawBaths();
    for (const b of this.flock.birds) {
      if (b.mode === 'gone' || shadow.count >= shadow.most) continue;
      const S = b.scale * (1 + Math.max(b.y, 0) * 0.0009),
        screenY = b.z * SIN_VIEW - b.y * COS_VIEW - this.top,
        reach = S * 3.2;
      const groundY = b.z * SIN_VIEW - this.top;
      if (
        b.x < -reach ||
        b.x > this.width + reach ||
        Math.max(screenY, groundY) < -reach ||
        Math.min(screenY, groundY) > this.height + reach
      )
        continue;
      const size = S * this.dpr;
      let batch = this.batches[size > 74 ? 2 : size > (this.fine ? 30 : 46) ? 1 : 0];
      if (batch.count >= batch.most) batch = this.batches[1];
      const d = batch.data;
      let o = batch.count++ * batch.stride;
      const stand = (b.standing = b.info.stand * (1 + b.stretch) * mix(1, 0.86, Math.max(b.tuck, b.gray, b.doze))),
        pitch = b.pitch,
        up = b.y + b.hop + stand * S;
      const cy = Math.cos(b.yaw / 2),
        sy = Math.sin(b.yaw / 2),
        cp = Math.cos(-pitch / 2),
        sp = Math.sin(-pitch / 2),
        cr = Math.cos(b.roll / 2),
        sr = Math.sin(b.roll / 2);
      d[o++] = b.x;
      d[o++] = up;
      d[o++] = b.z;
      d[o++] = S;
      d[o++] = cy * sp * cr + sy * cp * sr;
      d[o++] = sy * cp * cr - cy * sp * sr;
      d[o++] = cy * cp * sr - sy * sp * cr;
      d[o++] = cy * cp * cr + sy * sp * sr;
      d[o++] = b.headYaw;
      d[o++] = -b.headPitch;
      d[o++] = -b.roll * 0.75;
      d[o++] = pitch * mix(0.8, 0.7, ease(0.4, 0.8, pitch));
      // The wingbeat: a fast downstroke, the hand trailing the arm, and a half fold on the way up.
      const beat = Math.sin(b.beatPhase),
        open = 1 - b.fold,
        rising = Math.max(0, Math.cos(b.beatPhase)) * b.beatSize * open;
      const flex = b.scale > 28 ? 0.2 : 0.34;
      d[o++] = clamp(b.fold + rising * flex, 0, 1);
      d[o++] = 0.12 + beat * 0.88 * b.beatSize + b.flare * 0.3;
      d[o++] = Math.sin(b.beatPhase - 1.15) * 0.62 * b.beatSize - 0.05;
      d[o++] = b.flare * 0.85 + Math.cos(b.beatPhase) * -0.22 * b.beatSize;
      d[o++] = b.tail;
      d[o++] = b.tailPitch;
      d[o++] = b.legs;
      d[o++] = b.puff;
      d[o++] = b.species;
      d[o++] = b.seed;
      d[o++] = b.blink;
      d[o++] = b.gray;
      const shape = b.info.shape;
      d[o++] = shape[0];
      d[o++] = shape[1];
      d[o++] = shape[2];
      d[o++] = shape[3];
      d[o++] = b.info.tail;
      d[o++] = b.info.wing;
      d[o++] = stand + (b.hop / S) * 0.2;
      d[o++] = b.alpha;
      d[o++] = b.neck;
      d[o++] = b.mode === 'fly' ? 0.25 : 1;
      d[o++] = Math.round(b.doze * 100) + b.peek * (b.seed % 2 < 1 ? -0.45 : 0.45);
      d[o++] = b.glide * 0.5 * open;
      d[o++] = b.crest;
      d[o++] = b.info.long;
      d[o++] = b.info.eye;
      d[o++] = b.info.flat;
      const lift = Math.max(b.y + b.hop - (b.spot?.ground || 0), 0),
        sd = shadow.data;
      let q = shadow.count++ * shadow.stride,
        soft = lift / S;
      sd[q++] = b.x + lift * 0.4 + S * 0.08;
      sd[q++] = groundY + this.top + lift * 0.1 + S * 0.04 - (b.spot?.ground || 0) * COS_VIEW;
      sd[q++] = S;
      sd[q++] = this.softShadows ? Math.min(soft * 0.075, 0.95) : 0.12;
      sd[q++] = b.yaw;
      sd[q++] = open;
      sd[q++] = b.alpha * mix(0.42, 0.24, clamp(soft / 5, 0, 1)) * (1 - clamp(soft / 26, 0, 0.85)) * mix(1, 1.25, u.uNight.value);
      sd[q++] = 1;
    }
    for (const b of [...this.batches, shadow, this.bits]) {
      b.geometry.instanceCount = b.count;
      b.mesh.visible = b.count > 0;
      if (b.count) {
        // three.js r159 replaced updateRange with addUpdateRange.
        if (b.buffer.addUpdateRange) {
          b.buffer.clearUpdateRanges();
          b.buffer.addUpdateRange(0, b.count * b.stride);
        } else b.buffer.updateRange.count = b.count * b.stride;
        b.buffer.needsUpdate = true;
      }
    }
    this.renderer.render(this.scene, this.camera);
  }
  drawBits() {
    const batch = this.bits,
      d = batch.data;
    batch.count = 0;
    for (const s of this.flock.bits) {
      if (batch.count >= batch.most) break;
      const x = s.seed ? s.control.x + s.x : s.x,
        z = s.seed ? s.control.y / SIN_VIEW + s.z : s.z,
        y = s.y + (s.drop || 0);
      let o = batch.count++ * batch.stride;
      d[o++] = x;
      d[o++] = y;
      d[o++] = z;
      d[o++] = s.size;
      d[o++] = s.angle;
      d[o++] = s.kind;
      d[o++] = clamp(s.alpha, 0, 1);
      d[o++] = s.stretch;
    }
    for (const heap of this.flock.heaps) heap.draw(batch);
  }
  drawBaths() {
    for (const b of this.baths) {
      if (!b.building) {
        if (b.shown) this.buildBath(b);
        continue;
      }
      if (!b.ready) continue;
      b.mesh.visible = b.shown;
      if (!b.shown) continue;
      const u = b.mesh.material.uniforms;
      u.uSpot.value.set(b.x, b.y, this.dpr, b.y / SIN_VIEW);
      u.uSamples.value = this.dpr > 1.6 || this.samples < 4 ? 2 : 4;
      u.uWater.value.set(b.level, b.time, b.lively, b.spring);
      b.rings.forEach((r, i) => u.uRings.value[i].fromArray(r));
    }
  }
}

/* ---- 5. Nests and branches: laid twig by twig, once, and kept as an image ---- */

const roundRect = (x0, y0, w, h, r) => {
  const f = (x, y) => {
    const dx = Math.abs(x - x0 - w / 2) - w / 2 + r,
      dy = Math.abs(y - y0 - h / 2) - h / 2 + r;
    return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
  };
  const points = [],
    steps = Math.max(6, Math.round(r / 2.5));
  for (const [cx, cy, a] of [
    [x0 + w - r, y0 + r, -0.5],
    [x0 + w - r, y0 + h - r, 0],
    [x0 + r, y0 + h - r, 0.5],
    [x0 + r, y0 + r, 1],
  ])
    for (let i = 0; i <= steps; i++) {
      const t = (a + (i / steps) * 0.5) * Math.PI;
      points.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]);
    }
  f.loops = [contour(points)];
  f.rect = [x0, y0, w, h, r];
  return f;
};
const circle = (cx, cy, r) => roundRect(cx - r, cy - r, 2 * r, 2 * r, r);
const ring = (cx, cy, radius, half) => {
  const f = (x, y) => Math.abs(Math.hypot(x - cx, y - cy) - radius) - half;
  f.loops = [circle(cx, cy, radius + half).loops[0], { ...circle(cx, cy, radius - half).loops[0], inner: true }];
  return f;
};
function heart(w, h) {
  const points = [],
    n = 88;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * TAU,
      s = Math.sin(t);
    points.push([
      w / 2 + ((16 * s * s * s) / 33) * w,
      h * 0.42 - ((13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 30.5) * h,
    ]);
  }
  const f = (x, y) => {
    let best = 1e9,
      inside = false;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const [ax, ay] = points[j],
        [bx, by] = points[i],
        ex = bx - ax,
        ey = by - ay,
        t = clamp(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey), 0, 1),
        dx = x - ax - ex * t,
        dy = y - ay - ey * t;
      best = Math.min(best, dx * dx + dy * dy);
      if (ay > y !== by > y && x < (ex * (y - ay)) / ey + ax) inside = !inside;
    }
    return Math.sqrt(best) * (inside ? -1 : 1);
  };
  f.loops = [contour(points)];
  return f;
}
// A closed outline, walked at an even pace, with the direction that points away from it at every step.
function contour(corners) {
  const points = [],
    step = 1.5;
  let rest = 0;
  for (let i = 0; i < corners.length; i++) {
    const a = corners[i],
      b = corners[(i + 1) % corners.length],
      length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (length < 1e-6) continue;
    let s = rest;
    for (; s < length; s += step) points.push([mix(a[0], b[0], s / length), mix(a[1], b[1], s / length)]);
    rest = s - length;
  }
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const a = points[(i + n - 2) % n],
      b = points[(i + 2) % n],
      tx = b[0] - a[0],
      ty = b[1] - a[1],
      l = Math.hypot(tx, ty) || 1;
    points[i][2] = ty / l;
    points[i][3] = -tx / l;
  }
  return {
    points,
    length: n * step,
    at(s, out) {
      const u = (((s / step) % n) + n) % n,
        i = Math.floor(u),
        t = u - i,
        p = points[i],
        q = points[(i + 1) % n];
      return [mix(p[0], q[0], t) + mix(p[2], q[2], t) * out, mix(p[1], q[1], t) + mix(p[3], q[3], t) * out, p[2], p[3]];
    },
  };
}

const TRAY_PAD = 46,
  FOCUS = [64, 118, 222]; // one blue that is clear on both themes
const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`,
  tone = (c, k) => c.map(v => clamp(v * k, 0, 255));
// A repeatable dice, so the same control always gets the same twigs.
const dice = seed => {
  let s = seed >>> 0 || 1;
  return (lo = 0, hi = 1) => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return lo + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (hi - lo);
  };
};
const trace = (g, points, close) => {
  g.beginPath();
  points.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
  if (close) g.closePath();
};
const walk = (loop, out) => loop.points.map(p => [p[0] + p[2] * out, p[1] + p[3] * out]);
// Only the blurred shadow of a drawing: the drawing itself lands far outside the picture.
function shadowOf(g, color, blur, dx, dy, draw) {
  const far = 4000;
  g.save();
  g.shadowColor = color;
  g.shadowBlur = blur * g.scaling;
  g.shadowOffsetX = (far + dx) * g.scaling;
  g.shadowOffsetY = dy * g.scaling;
  g.translate(-far, 0);
  draw();
  g.restore();
}

/* The clean style draws the same shapes as vector lines. Their colors are CSS variables, so they follow the theme by themselves. */
const outline = (shape, grow, className, more = '') => {
  if (shape.rect) {
    const [x, y, w, h, r] = shape.rect;
    return `<rect class="${className}" x="${x - grow}" y="${y - grow}" width="${w + 2 * grow}" height="${h + 2 * grow}" rx="${r + grow}" ${more}/>`;
  }
  // Other shapes grow from their middle, so that sharp corners stay sharp.
  const points = shape.loops[0].points,
    xs = points.map(p => p[0]),
    ys = points.map(p => p[1]),
    cx = (Math.min(...xs) + Math.max(...xs)) / 2,
    cy = (Math.min(...ys) + Math.max(...ys)) / 2,
    k = 1 + grow / (Math.max(...xs) - cx);
  return `<path class="${className}" stroke-linejoin="round" d="M${points.map(p => (cx + (p[0] - cx) * k).toFixed(1) + ',' + (cy + (p[1] - cy) * k).toFixed(1)).join('L')}Z" ${more}/>`;
};

/* A nest: a plain soft floor inside a slim rim of thin twigs that run along it, over and under each other.
   Painters pause now and then; the kit resumes them while the frame has time left. */
const nest = (shape, options = {}) =>
  Object.assign(weave(shape, options), {
    clean: outline(shape, (options.rim || 6) / 2, options.floor === false ? 'bird-shape is-open' : 'bird-shape'),
  });
const weave = (shape, { rim = 6, floor = true, seed = 1 }) =>
  function* (g, wood) {
    const roll = dice(seed * 7919),
      fill = out => {
        g.beginPath();
        for (const l of shape.loops) {
          walk(l, l.inner ? -out : out).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
          g.closePath();
        }
      };
    const band = (out, width) => {
      g.lineWidth = width;
      for (const l of shape.loops) {
        trace(g, walk(l, l.inner ? -out : out), true);
        g.stroke();
      }
    };
    g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = g.fillStyle = '#000';
    const drop = floor
      ? () => {
          fill(rim - 1);
          g.fill('evenodd');
        }
      : () => band(rim / 2, rim - 1);
    if (wood.haze && !floor) shadowOf(g, rgba(wood.haze, 0.34), 22, 0, -6, () => band(rim / 2, 14));
    shadowOf(g, rgba(wood.shade, wood.drop * 0.62), 13, 3, 6, drop);
    shadowOf(g, rgba(wood.shade, wood.drop), 3, 0.8, 1.6, drop);
    yield;
    if (floor) {
      let top = 1e9,
        low = -1e9;
      for (const p of shape.loops[0].points) {
        top = Math.min(top, p[1]);
        low = Math.max(low, p[1]);
      }
      const lining = g.createLinearGradient(0, top, 0, low);
      lining.addColorStop(0, rgba(wood.floorEdge));
      lining.addColorStop(0.55, rgba(wood.floor));
      lining.addColorStop(1, rgba(wood.floor));
      g.save();
      fill(1);
      g.fillStyle = lining;
      g.fill('evenodd');
      g.clip('evenodd');
      shadowOf(g, rgba(wood.shade, wood.inner), 5, 1.4, 2.4, () => band(2, 4));
      shadowOf(g, rgba(wood.shade, wood.inner * 0.7), 1.5, 0.3, 0.7, () => band(2, 4));
      g.restore();
      yield;
    }
    g.strokeStyle = rgba(wood.gap);
    band(rim / 2, rim - 1.6);
    for (const loop of shape.loops) {
      const flip = loop.inner ? -1 : 1,
        count = Math.round((loop.length * rim) / 18);
      for (let n = 0; n < count; n++) {
        if (n % 10 === 9) yield;
        const depth = n / count,
          w = roll(0.7, 1.3),
          length = Math.min(roll(20, 58), loop.length * 0.22),
          start = roll(0, loop.length),
          color = wood.twigs[Math.floor(roll(0, wood.twigs.length))];
        const side = roll() < 0.5,
          from = side ? roll(0.02, 0.3) : roll(0.7, 0.98),
          to = side ? roll(0.62, 0.98) : roll(0.02, 0.38),
          bow = roll(-0.16, 0.16),
          parts = Math.max(3, Math.round(length / 5)),
          line = [];
        for (let i = 0; i <= parts; i++) {
          const t = i / parts,
            across = clamp(mix(from, to, t * t * (3 - 2 * t)) + bow * Math.sin(t * Math.PI), 0.03, 0.97),
            p = loop.at(start + t * length, flip * (0.5 + across * (rim - 1)));
          p.push(across * 2 - 1);
          line.push(p);
        }
        g.save();
        g.translate(0.35, 0.75);
        trace(g, line);
        g.strokeStyle = rgba(wood.gap, 0.42);
        g.lineWidth = w + 0.5;
        g.stroke();
        g.restore();
        for (let i = 0; i < parts; i++) {
          const a = line[i],
            b = line[i + 1],
            q = (a[4] + b[4]) / 2,
            up = Math.sqrt(1 - q * q * 0.9),
            light = Math.max(0, (a[2] * q * -0.46 + a[3] * q * -0.62) * flip + up * 0.64),
            k = (0.5 + 0.66 * light) * mix(0.8, 1.08, depth);
          g.beginPath();
          g.moveTo(a[0], a[1]);
          g.lineTo(b[0], b[1]);
          g.lineWidth = w * (i === 0 || i === parts - 1 ? 0.8 : 1);
          g.strokeStyle = rgba(tone(color, k));
          g.stroke();
          if (depth > 0.45 && light > 0.62) {
            g.beginPath();
            g.moveTo(a[0] - 0.2, a[1] - 0.28);
            g.lineTo(b[0] - 0.2, b[1] - 0.28);
            g.lineWidth = w * 0.36;
            g.strokeStyle = wood.frost ? rgba(wood.frost, roll() < 0.55 ? roll(0.12, 0.6) : 0) : rgba([255, 250, 234], 0.34);
            g.stroke();
          }
        }
      }
      // A few twig ends stick out, close to the rim.
      if (!loop.inner)
        for (let n = 0, ends = Math.round(loop.length / 52); n < ends; n++) {
          const s = ((n + roll(0.1, 0.9)) / ends) * loop.length,
            way = roll() < 0.5 ? -1 : 1,
            a = loop.at(s, rim * 0.6),
            b = loop.at(s + way * roll(8, 13), rim + roll(0.4, 1.8)),
            c = wood.twigs[Math.floor(roll(0, wood.twigs.length))];
          g.beginPath();
          g.moveTo(a[0], a[1]);
          g.lineTo(b[0], b[1]);
          g.lineWidth = roll(0.7, 1.05);
          g.strokeStyle = rgba(tone(c, 0.86));
          g.stroke();
        }
      // Fresh snow lies on the upper side of the rim.
      if (wood.snow && !loop.inner)
        for (let s = 0; s < loop.length; s += roll(9, 20)) {
          const n = loop.at(s, 0)[3];
          if (n > 0.1 ? roll() < 0.8 : roll() < 0.12) continue;
          const run = roll(8, 24),
            line = [];
          for (let i = 0; i <= 5; i++) line.push(loop.at(s + (run * i) / 5, rim * (0.62 + 0.06 * Math.sin(i * 2))));
          trace(g, line);
          g.lineWidth = roll(1.6, 3.1);
          g.strokeStyle = rgba([206, 220, 238], 0.9);
          g.stroke();
          g.save();
          g.translate(-0.3, -0.55);
          trace(g, line);
          g.lineWidth *= 0.72;
          g.strokeStyle = rgba(wood.frost);
          g.stroke();
          g.restore();
        }
      yield;
    }
  };

/* A branch: a tapering limb with bark, a few side twigs and buds. from and to are its ends, thick its radius at both. */
const branch = options => {
  const {
      from: [x, y],
      to: [u, v],
    } = options,
    h = (y + v) / 2,
    d = `M${x},${h}H${u}`;
  return Object.assign(limb(options), {
    clean: options.bare ? '' : `<path class="bird-glow" d="${d}"/><path class="bird-rule" d="${d}"/>`,
  });
};
const limb = ({ from, to, thick = [3.6, 2], bend = 2, twigs = 3, seed = 1, haze = true, buds = true, ties }) =>
  function* (g, wood) {
    const roll = dice(seed * 104729),
      dx = to[0] - from[0],
      dy = to[1] - from[1],
      length = Math.hypot(dx, dy),
      ux = dx / length,
      uy = dy / length,
      phase = roll(0, TAU),
      limbs = [],
      knobs = [];
    const spine = t => {
      const wave =
        bend *
        (Math.sin((t * length) / 74 + phase) * 0.6 + Math.sin((t * length) / 31 + phase * 2) * 0.28) *
        Math.min(1, t * 8, (1 - t) * 8 + 0.4);
      return [from[0] + dx * t - uy * wave, from[1] + dy * t + ux * wave];
    };
    const main = [];
    for (let i = 0, n = Math.max(8, Math.round(length / 4)); i <= n; i++) {
      const t = i / n;
      main.push([...spine(t), mix(thick[0], thick[1], t) * (1 + 0.07 * Math.sin((t * length) / 9 + phase))]);
    }
    limbs.push(main);
    for (let i = 0; i < twigs; i++) {
      const t = clamp((i + 0.5 + roll(-0.28, 0.28)) / twigs, 0.04, 0.96),
        p = spine(t),
        side = i % 2 ? 1 : -1,
        r = mix(thick[0], thick[1], t),
        a = side * roll(0.45, 0.85),
        reach = roll(9, 17) + r * 1.5,
        twig = [];
      for (let k = 0; k <= 5; k++) {
        const s = k / 5,
          turn = a * (1 - 0.35 * s),
          x = ux * Math.cos(turn) - uy * Math.sin(turn),
          y = uy * Math.cos(turn) + ux * Math.sin(turn);
        twig.push([p[0] + x * reach * s, p[1] + y * reach * s, mix(r * 0.5, 0.65, s)]);
      }
      limbs.unshift(twig);
      const e = twig[5],
        d = twig[4];
      if (buds) knobs.push([e[0], e[1], Math.atan2(e[1] - d[1], e[0] - d[0]), roll(1.5, 2), roll() < 0.6]);
      if (buds && roll() < 0.6) {
        const m = twig[3];
        knobs.push([m[0], m[1], Math.atan2(uy, ux) + a * 1.9, 1.25, false]);
      }
    }
    const end = main[main.length - 1],
      back = main[main.length - 3];
    if (buds) knobs.push([end[0], end[1], Math.atan2(end[1] - back[1], end[0] - back[0]), thick[1] * 0.95 + 0.4, true]);
    const outline = (limb, shrink, shift) => {
      const left = [],
        right = [];
      limb.forEach((p, i) => {
        const a = limb[Math.max(i - 1, 0)],
          b = limb[Math.min(i + 1, limb.length - 1)],
          tx = b[0] - a[0],
          ty = b[1] - a[1],
          l = Math.hypot(tx, ty) || 1,
          r = p[2] * shrink,
          sx = p[0] - 0.24 * p[2] * shift,
          sy = p[1] - 0.46 * p[2] * shift;
        left.push([sx + (ty / l) * r, sy - (tx / l) * r]);
        right.push([sx - (ty / l) * r, sy + (tx / l) * r]);
      });
      trace(g, [...left, ...right.reverse()], true);
    };
    const all = () => {
      for (const l of limbs) {
        outline(l, 1, 0);
        g.fill();
      }
    };
    g.lineCap = g.lineJoin = 'round';
    g.fillStyle = g.strokeStyle = '#000';
    // Moonlight on the ground behind the branch, so that a black bird on it stands out.
    if (wood.haze && haze) {
      shadowOf(g, rgba(wood.haze, 0.34), 26, 0, -8, () => {
        g.lineWidth = 13;
        trace(g, main);
        g.stroke();
      });
      yield;
    }
    shadowOf(g, rgba(wood.shade, wood.drop * 0.55), 10, 3, 7, all);
    shadowOf(g, rgba(wood.shade, wood.drop * 0.9), 2.5, 0.8, 2, all);
    yield;
    const ramp = (c, k) => (k < 0.5 ? c[0].map((v, i) => mix(v, c[1][i], k * 2)) : c[1].map((v, i) => mix(v, c[2][i], k * 2 - 1)));
    for (const l of limbs)
      for (let i = 0; i < 6; i++) {
        outline(l, 1 - (i / 6) * 0.9, i / 6);
        g.fillStyle = rgba(ramp(wood.bark, i / 5));
        g.fill();
      }
    yield;
    g.save();
    g.beginPath();
    outline(main, 1, 0);
    g.clip();
    for (let i = 0, n = length / 4; i < n; i++) {
      const t = roll(0, 0.98),
        across = roll(-0.8, 0.9),
        a = spine(t),
        b = spine(Math.min(1, t + roll(5, 15) / length)),
        r = mix(thick[0], thick[1], t);
      g.beginPath();
      g.moveTo(a[0] - uy * across * r, a[1] + ux * across * r);
      g.lineTo(b[0] - uy * across * r, b[1] + ux * across * r);
      g.lineWidth = roll(0.35, 0.7);
      g.strokeStyle = roll() < 0.6 ? rgba(wood.mark, roll(0.12, 0.34)) : rgba(wood.bark[2], roll(0.2, 0.5));
      g.stroke();
    }
    for (let s = roll(4, 14); s < length; s += roll(7, 26)) {
      const p = spine(s / length),
        r = mix(thick[0], thick[1], s / length),
        lo = roll(-0.7, 0.1),
        hi = lo + roll(0.5, 1.1);
      g.beginPath();
      g.moveTo(p[0] - uy * lo * r, p[1] + ux * lo * r);
      g.quadraticCurveTo(
        p[0] + ux * 0.9 - ((uy * (lo + hi)) / 2) * r,
        p[1] + uy * 0.9 + ((ux * (lo + hi)) / 2) * r,
        p[0] - uy * hi * r,
        p[1] + ux * hi * r,
      );
      g.lineWidth = roll(0.5, 1.1);
      g.strokeStyle = rgba(wood.mark, roll(0.3, 0.62));
      g.stroke();
    }
    g.restore();
    yield;
    if (wood.snow)
      for (let i = 0; i < main.length - 3; i++) {
        if (roll() < 0.3) continue;
        const line = main.slice(i, i + 3).map(p => [p[0], p[1] - p[2] * 0.72]);
        trace(g, line);
        g.lineWidth = main[i][2] * roll(0.55, 0.85);
        g.strokeStyle = rgba([206, 220, 238], 0.95);
        g.stroke();
        g.save();
        g.translate(0, -0.6);
        trace(g, line);
        g.lineWidth *= 0.7;
        g.strokeStyle = rgba(wood.frost);
        g.stroke();
        g.restore();
      }
    else if (wood.frost)
      for (const l of limbs)
        for (let i = 0; i < l.length - 1; i++) {
          if (roll() < 0.35) continue;
          const a = l[i],
            b = l[i + 1];
          g.beginPath();
          g.moveTo(a[0] - 0.3 * a[2], a[1] - a[2] * 0.78);
          g.lineTo(b[0] - 0.3 * b[2], b[1] - b[2] * 0.78);
          g.lineWidth = roll(0.5, 1.05);
          g.strokeStyle = rgba(wood.frost, roll(0.18, 0.62));
          g.stroke();
        }
    for (const [x, y, a, r, green] of knobs)
      for (let i = 0; i < 4; i++) {
        const k = 1 - (i / 4) * 0.8;
        g.save();
        g.translate(x - (0.25 * r * i) / 4, y - (0.4 * r * i) / 4);
        g.rotate(a);
        g.beginPath();
        g.moveTo(-r * 0.7 * k, 0);
        g.bezierCurveTo(-r * 0.5 * k, -r * 1.25 * k, r * 1.1 * k, -r * 0.95 * k, r * 2.1 * k, 0);
        g.bezierCurveTo(r * 1.1 * k, r * 0.95 * k, -r * 0.5 * k, r * 1.25 * k, -r * 0.7 * k, 0);
        g.fillStyle = rgba(ramp(green ? wood.tip : wood.bud, i / 3));
        g.fill();
        g.restore();
      }
    // Turns of thin twine that hold something to the branch.
    for (const t of ties || []) {
      const p = spine(t),
        r = mix(thick[0], thick[1], t);
      for (let i = 0; i < 4; i++) {
        const x = p[0] + (i - 1.5) * 1.35;
        g.beginPath();
        g.moveTo(x + 0.7, p[1] - r - 0.5);
        g.quadraticCurveTo(x - 0.7, p[1], x - 0.3, p[1] + r + 2.6);
        g.lineWidth = 1.5;
        g.strokeStyle = rgba(wood.mark, 0.55);
        g.stroke();
        g.lineWidth = 0.95;
        g.strokeStyle = rgba(tone(wood.twine, 0.88 + 0.08 * i));
        g.stroke();
      }
    }
  };

/* The seed cup: a small open basket on the branch. The back of the rim, a heap of seed, then the woven front. */
const cup = options => {
  const { x, y, rx = 21, ry = 11, deep = 15 } = options,
    low = y + ry + deep * 0.62,
    grains = [
      [-11, 1],
      [-4, 2.5],
      [4, 2.5],
      [11, 1],
      [-7.5, -2.5],
      [0, -1.5],
      [7.5, -2.5],
      [-3, -5],
      [4, -5],
    ];
  return Object.assign(basket(options), {
    clean:
      `<path class="bird-shape" d="M${x - rx},${y}C${x - rx * 0.98},${y + deep * 0.75} ${x - rx * 0.62},${low} ${x},${low}S${x + rx * 0.98},${y + deep * 0.75} ${x + rx},${y}"/><ellipse class="bird-shape" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>` +
      grains.map(([a, b]) => `<ellipse class="bird-grain" cx="${x + a}" cy="${y + b}" rx="2.6" ry="1.9"/>`).join(''),
  });
};
const basket = ({ x, y, rx = 21, ry = 11, deep = 15, seed = 1, kinds }) =>
  function* (g, wood) {
    const roll = dice(seed * 6151),
      at = (a, k, drop = 0) => [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k + drop],
      pick = () => wood.twigs[Math.floor(roll(0, wood.twigs.length))];
    const body = () => {
      g.beginPath();
      g.ellipse(x, y, rx, ry, 0, Math.PI, TAU);
      g.bezierCurveTo(x + rx * 0.98, y + deep * 0.75, x + rx * 0.62, y + ry + deep * 0.62, x, y + ry + deep * 0.62);
      g.bezierCurveTo(x - rx * 0.62, y + ry + deep * 0.62, x - rx * 0.98, y + deep * 0.75, x - rx, y);
    };
    const strand = (points, w, c, k) => {
      g.beginPath();
      points.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
      g.lineWidth = w + 0.6;
      g.strokeStyle = rgba(wood.gap, 0.5);
      g.save();
      g.translate(0.3, 0.7);
      g.stroke();
      g.restore();
      g.lineWidth = w;
      g.strokeStyle = rgba(tone(c, k));
      g.stroke();
    };
    g.lineCap = g.lineJoin = 'round';
    g.fillStyle = g.strokeStyle = '#000';
    if (wood.haze)
      shadowOf(g, rgba(wood.haze, 0.34), 20, 0, 0, () => {
        body();
        g.fill();
      });
    shadowOf(g, rgba(wood.shade, wood.drop * 0.8), 9, 4, 6, () => {
      body();
      g.fill();
    });
    shadowOf(g, rgba(wood.shade, wood.drop), 3, 1, 2, () => {
      body();
      g.fill();
    });
    yield;
    body();
    g.fillStyle = rgba(wood.gap);
    g.fill();
    g.save();
    g.clip();
    // Bands of twig around the bowl, darker toward the bottom and the right.
    for (let band = 0; band < 6; band++)
      for (let n = 0; n < 9; n++) {
        const t = (band + roll(-0.2, 0.3)) / 5.4,
          from = Math.PI * (n / 9 + roll(-0.05, 0.02)),
          to = from + roll(0.5, 0.85),
          line = [];
        const k = mix(1, 0.6, t * t);
        for (let i = 0; i <= 6; i++) {
          const a = mix(from, to, i / 6);
          line.push([
            x + Math.cos(a) * rx * k * 1.02,
            y + Math.sin(a) * ry * mix(1.05, 0.95, t) + t * deep * 0.62 + ((n + band) % 2) * 0.5,
          ]);
        }
        strand(line, roll(0.9, 1.5), pick(), (0.62 + 0.42 * Math.max(0, -Math.cos((from + to) / 2) * 0.5 + 0.45)) * mix(1.05, 0.68, t));
      }
    g.restore();
    yield;
    // Inside: shade, then seed heaped up in the middle.
    g.save();
    g.beginPath();
    g.ellipse(x, y, rx - 2, ry - 1.6, 0, 0, TAU);
    g.fillStyle = rgba(wood.gap.map((v, i) => mix(v, wood.floor[i], 0.22)));
    g.fill();
    g.clip();
    shadowOf(g, rgba(wood.shade, 0.6), 5, 2, 3, () => {
      g.lineWidth = 5;
      g.beginPath();
      g.ellipse(x, y, rx, ry, 0, 0, TAU);
      g.stroke();
    });
    const grains = [];
    for (let n = 0; n < 84; n++) {
      const a = roll(0, TAU),
        r = Math.sqrt(roll()) * 0.88;
      grains.push([x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r + 1.4 - (1 - r) * 5.5, n]);
    }
    grains.sort((a, b) => a[1] - b[1]);
    for (const [sx, sy, n] of grains)
      paintSeed(g, sx, sy, SEED_SIZE[kinds[n % kinds.length]] * 0.98, roll(0, TAU), kinds[n % kinds.length], wood);
    g.restore();
    yield;
    // The rim lies over the seed.
    for (let n = 0; n < 34; n++) {
      const from = roll(0, TAU),
        to = from + roll(0.5, 1.1),
        k = roll(0.95, 1.06),
        line = [];
      for (let i = 0; i <= 7; i++) line.push(at(mix(from, to, i / 7), k + 0.03 * Math.sin(i)));
      const m = (from + to) / 2;
      strand(line, roll(0.8, 1.4), pick(), 0.74 + 0.36 * clamp(-Math.cos(m) * 0.45 - Math.sin(m) * 0.55 + 0.4, 0, 1));
      if (wood.frost && roll() < (wood.snow ? 0.75 : 0.45)) {
        g.beginPath();
        line.forEach((p, i) => (i ? g.lineTo(p[0] - 0.2, p[1] - 0.7) : g.moveTo(p[0] - 0.2, p[1] - 0.7)));
        g.lineWidth = wood.snow ? 1.1 : 0.6;
        g.strokeStyle = rgba(wood.frost, wood.snow ? 0.85 : 0.4);
        g.stroke();
      }
    }
  };
const SEED_PAINT = {
  millet: [236, 186, 88],
  sunflower: [48, 44, 47],
  corn: [248, 190, 54],
  peanut: [214, 168, 110],
  nyjer: [66, 55, 46],
  safflower: [247, 240, 222],
};
function paintSeed(g, x, y, size, angle, kind, wood) {
  const c = SEED_PAINT[kind],
    dim = wood.haze ? 0.74 : 1,
    [a, b] = {
      millet: [0.62, 0.52],
      sunflower: [1, 0.5],
      corn: [0.86, 0.66],
      peanut: [1.15, 0.5],
      nyjer: [0.95, 0.3],
      safflower: [0.86, 0.46],
    }[kind];
  g.fillStyle = rgba(wood.shade, 0.45);
  g.beginPath();
  g.ellipse(x + 0.5, y + 0.8, size * a, size * b, angle, 0, TAU);
  g.fill();
  g.fillStyle = rgba(tone(c, 0.8 * dim));
  g.beginPath();
  g.ellipse(x, y, size * a, size * b, angle, 0, TAU);
  g.fill();
  g.fillStyle = rgba(tone(c, 1.18 * dim));
  g.beginPath();
  g.ellipse(x - size * 0.14, y - size * 0.18, size * a * 0.58, size * b * 0.5, angle, 0, TAU);
  g.fill();
  if (kind === 'sunflower') {
    g.strokeStyle = rgba([232, 226, 212], 0.8 * dim);
    g.lineWidth = size * 0.16;
    g.beginPath();
    g.moveTo(x - Math.cos(angle) * size * 0.7, y - Math.sin(angle) * size * 0.7);
    g.lineTo(x + Math.cos(angle) * size * 0.7, y + Math.sin(angle) * size * 0.7);
    g.stroke();
  }
}

function* drawArt(canvas, items, width, height, theme) {
  // Drawn at twice the size at least, so that the finest twigs stay smooth.
  const scale = clamp(Math.ceil(window.devicePixelRatio || 1), 2, 3);
  canvas.width = Math.round((width + TRAY_PAD * 2) * scale);
  canvas.height = Math.round((height + TRAY_PAD * 2) * scale);
  Object.assign(canvas.style, {
    left: -TRAY_PAD + 'px',
    top: -TRAY_PAD + 'px',
    width: canvas.width / scale + 'px',
    height: canvas.height / scale + 'px',
  });
  const g = canvas.getContext('2d');
  g.scaling = scale;
  g.scale(scale, scale);
  g.translate(TRAY_PAD, TRAY_PAD);
  yield;
  for (const paint of items) {
    g.save();
    yield* paint(g, THEMES[theme].wood);
    g.restore();
  }
}
function* drawFocusRing(canvas, field, width, height, rim) {
  const dpr = Math.min(window.devicePixelRatio || 1, 3),
    W = Math.round((width + TRAY_PAD * 2) * dpr),
    H = Math.round((height + TRAY_PAD * 2) * dpr);
  const image = new ImageData(W, H),
    out = image.data;
  for (let j = 0, o = 0; j < H; j++, j % 12 || (yield))
    for (let i = 0; i < W; i++, o += 4) {
      const d = field((i + 0.5) / dpr - TRAY_PAD, (j + 0.5) / dpr - TRAY_PAD) - rim - 5;
      [out[o], out[o + 1], out[o + 2]] = FOCUS;
      out[o + 3] = 255 * clamp((1.25 - Math.abs(d)) * dpr + 0.5, 0, 1);
    }
  canvas.width = W;
  canvas.height = H;
  Object.assign(canvas.style, { left: -TRAY_PAD + 'px', top: -TRAY_PAD + 'px', width: W / dpr + 'px', height: H / dpr + 'px' });
  canvas.getContext('2d').putImageData(image, 0, 0);
}

export { Stage, branch, circle, cup, drawArt, drawFocusRing, heart, nest, outline, roundRect };
