import * as THREE from 'three';
import { clamp, mix } from './themes.js';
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
import { MAX_BIRDS, MAX_BITS, MAX_GRAINS, ease } from './flock.js';

/* ---- 4. The stage: one transparent canvas laid over the page ---- */

// Phones and tablets: a finger on the screen and little graphics memory.
const coarse = () => matchMedia('(pointer: coarse)').matches;

class Stage {
  constructor(flock) {
    this.flock = flock;
    this.margin = 140;
    this.softShadows = true;
    this.light = false;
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
      uGlaze: color(),
      uGlow: color(),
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
      ['uPool', theme.flat.pool],
      ['uGlaze', theme.flat.glaze],
      ['uGlow', theme.flat.glow],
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
      if (this.gone) return;
      this.batches.push(this.birdBatch(level));
    }
    this.shadows = this.shadowBatch();
    this.bits = this.bitBatch();
    await rest();
    if (this.gone) return;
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
    this.lost = this.gone = true;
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
      // Finer than this no eye can tell on a phone, but the canvas would take twice the graphics memory.
      dpr = Math.min(window.devicePixelRatio || 1, coarse() ? 2.5 : Infinity);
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
      shadow = this.shadows,
      { scale } = this.flock.view, // birds are measured in pixels of the kit, see Control.measure
      viewTop = this.top / scale,
      width = this.width / scale,
      height = this.height / scale;
    u.uView.value.set(0, viewTop, width, height);
    for (const b of this.batches) b.count = 0;
    shadow.count = 0;
    const crowded = this.flock.inAir > 70;
    this.drawBits();
    this.drawBaths();
    for (const b of this.flock.birds) {
      if (b.mode === 'gone' || shadow.count >= shadow.most) continue;
      const S = b.scale * (1 + Math.max(b.y, 0) * 0.0009),
        screenY = b.z * SIN_VIEW - b.y * COS_VIEW - viewTop,
        reach = S * 3.2;
      const groundY = b.z * SIN_VIEW - viewTop;
      if (b.x < -reach || b.x > width + reach || Math.max(screenY, groundY) < -reach || Math.min(screenY, groundY) > height + reach)
        continue;
      // Nobody sees the detail of a bird that crosses in a crowd.
      const size = S * this.dpr * scale,
        quick = b.mode === 'fly' && (crowded || this.light) ? 1.7 : 1;
      let batch = this.batches[size > 74 * quick ? 2 : size > 30 * quick ? 1 : 0];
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
      sd[q++] = groundY + viewTop + lift * 0.1 + S * 0.04 - (b.spot?.ground || 0) * COS_VIEW;
      sd[q++] = S;
      sd[q++] = this.softShadows ? Math.min(soft * 0.075, crowded ? 0.7 : 0.95) : Math.min(soft * 0.05, 0.4);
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
      u.uSpot.value.set(b.x, b.y, this.dpr * this.flock.view.scale, b.y / SIN_VIEW);
      u.uSamples.value = this.dpr > 1.6 || this.samples < 4 ? 2 : 4;
      u.uWater.value.set(b.level, b.time, b.lively, b.spring);
      b.rings.forEach((r, i) => u.uRings.value[i].fromArray(r));
    }
  }
}

export { Stage, coarse };
