/* ---- 1b. The bird: one mesh, every part tagged so the vertex shader can pose it ---- */

// Radius of the body at z along the spine (rest pose: beak toward +z, unit = body length).
function bodyRadius(z) {
  const t = Math.min(1, Math.max(0, (z + 0.6) / 1.08));
  return 0.285 * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.35)), 0.76);
}
const HEAD_CENTER = [0, 0.175, 0.43],
  HEAD_RADIUS = 0.205;

// Implicit surface of body and head melted together, negative inside.
function skinField(x, y, z) {
  const r = bodyRadius(z),
    radial = Math.hypot(x / 0.98, (y + 0.015) / 1.0);
  const pastEnd = Math.max(0, z - 0.48, -0.6 - z);
  const body = radial - r + pastEnd * 1.2;
  const hx = x / 0.96,
    hy = y - HEAD_CENTER[1],
    hz = (z - HEAD_CENTER[2]) / 1.06;
  const head = Math.hypot(hx, hy, hz) - HEAD_RADIUS;
  const k = 0.13,
    h = Math.max(k - Math.abs(body - head), 0) / k;
  return Math.min(body, head) - h * h * k * 0.25;
}

// How finely a bird is modeled: 0 for birds of about 25 pixels, 1 for sharper screens, 2 for close-ups.
const DETAIL = [
  { skin: [18, 13], beak: [3, 4], eye: [4, 6], blade: [3, 1], cover: [2, 1], leg: [3, 3], toe: [1, 3], feathers: 0.62 },
  { skin: [24, 18], beak: [4, 6], eye: [5, 8], blade: [3, 2], cover: [2, 2], leg: [4, 4], toe: [2, 3], feathers: 0.8 },
  { skin: [36, 28], beak: [6, 10], eye: [8, 12], blade: [5, 4], cover: [3, 4], leg: [6, 6], toe: [2, 5], feathers: 1 },
];

function buildBirdGeometry(level) {
  const detail = DETAIL[level];
  const A = [],
    B = [],
    C = [],
    D = [],
    index = [];
  const vertex = (a, b, c, d) => {
    A.push(...a);
    B.push(...b);
    C.push(...(c || [0, 0, 0, 0]));
    D.push(...(d || [0, 0, 0, 0]));
    return A.length / 4 - 1;
  };
  const grid = (rows, cols, wrap, make) => {
    const start = A.length / 4,
      across = wrap ? cols : cols + 1;
    for (let i = 0; i <= rows; i++) for (let j = 0; j < across; j++) make(i / rows, j / cols);
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        const a = start + i * across + j,
          b = start + i * across + ((j + 1) % across),
          c = a + across,
          d = b + across;
        index.push(a, c, b, b, c, d);
      }
  };
  const clamp01 = v => Math.min(1, Math.max(0, v));
  const smooth = (a, b, v) => {
    const t = clamp01((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  // Part 0: skin. Rays from a point inside the chest find the outer surface.
  const O = [0, 0.05, 0.13];
  grid(...detail.skin, true, (u, v) => {
    const th = Math.PI * u,
      ph = 2 * Math.PI * v;
    const d = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), -Math.cos(th)];
    let lo = 0,
      hi = 1.1;
    for (let s = 1.1; s > 0; s -= 0.02)
      if (skinField(O[0] + d[0] * s, O[1] + d[1] * s, O[2] + d[2] * s) < 0) {
        lo = s;
        hi = s + 0.02;
        break;
      }
    for (let n = 0; n < 12; n++) {
      const m = (lo + hi) / 2;
      if (skinField(O[0] + d[0] * m, O[1] + d[1] * m, O[2] + d[2] * m) < 0) lo = m;
      else hi = m;
    }
    const p = [O[0] + d[0] * lo, O[1] + d[1] * lo, O[2] + d[2] * lo],
      e = 0.012;
    let n = [
      skinField(p[0] + e, p[1], p[2]) - skinField(p[0] - e, p[1], p[2]),
      skinField(p[0], p[1] + e, p[2]) - skinField(p[0], p[1] - e, p[2]),
      skinField(p[0], p[1], p[2] + e) - skinField(p[0], p[1], p[2] - e),
    ];
    const l = Math.hypot(...n) || 1;
    n = n.map(q => q / l);
    vertex([...p, 0], [...n, smooth(0.13, 0.36, p[2] + p[1] * 0.75)]);
  });

  // Part 1: beak. Two mandibles, x/y/z are normalized and sized per species in the shader.
  for (const jaw of [1, -1])
    grid(...detail.beak, false, (u, v) => {
      const a = Math.PI * v,
        taper = Math.pow(1 - u, 0.8);
      const x = Math.cos(a) * taper,
        y = jaw * Math.sin(a) * taper;
      const n = [Math.cos(a), jaw * Math.sin(a), 0.45],
        l = Math.hypot(...n);
      vertex([x, y, u, 1], [n[0] / l, n[1] / l, n[2] / l, 1], [jaw, 0, 0, 0]);
    });

  // Part 2: eyes.
  for (const side of [1, -1])
    grid(...detail.eye, true, (u, v) => {
      const th = Math.PI * u,
        ph = 2 * Math.PI * v;
      const n = [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)];
      vertex([...n, 2], [...n, 1], [side, 0, 0, 0]);
    });

  // Feathers: blades of u (along) by v (across), posed by the shader.
  const feather = (part, f) => {
    const [rows, cols] = f.length > 0.3 ? detail.blade : detail.cover;
    grid(rows, cols, false, (u, v) =>
      vertex(
        [1 - Math.pow(1 - u, 1.5), v * 2 - 1, 0, part],
        [f.at, f.open, f.fold, f.length],
        [f.width, f.layer, f.side, f.order],
        [f.foldAcross, f.foldAlong, f.bone, f.row],
      ),
    );
  };
  const deg = Math.PI / 180,
    lerp = (a, b, t) => a + (b - a) * t;
  // Fewer feathers in a row are made wider, so the wing stays closed.
  const row = (count, make) => {
    const n = Math.max(2, Math.round(count * detail.feathers)),
      wider = Math.pow((count - 1) / (n - 1), 0.85);
    for (let i = 0; i < n; i++) make(i / (n - 1), t => t * (count - 1), wider);
  };
  for (const side of [1, -1]) {
    const add = f => feather(3, { foldAcross: 0, foldAlong: 0, order: 0, side, ...f, open: f.open * deg, fold: f.fold * deg });
    // Bones: 0 upper arm, 1 forearm, 2 hand. Rows: 0 primaries, 1 secondaries, 2 greater coverts, 3 median coverts, 4 lesser coverts, 5 tertials.
    row(9, (t, at, wider) => {
      add({
        row: 0,
        bone: 2,
        at: lerp(0.05, 1, t),
        open: lerp(-80, -7, Math.pow(t, 0.9)),
        fold: lerp(-93, -87, t),
        length: 0.42 + 0.23 * Math.sin(Math.min(1, t * 1.12) * Math.PI * 0.62),
        width: 0.052 * wider,
        layer: 0.004 + 0.0022 * (8 - at(t)),
        order: t,
        foldAcross: lerp(0.0, 0.03, t),
      });
    });
    row(8, (t, at, wider) => {
      add({
        row: 1,
        bone: 1,
        at: 1 - t,
        open: lerp(-82, -98, t),
        fold: lerp(-91, -94, t),
        length: lerp(0.41, 0.36, t),
        width: 0.058 * wider,
        layer: 0.024 + 0.0022 * at(t),
        order: t,
        foldAcross: lerp(0.0, -0.075, t),
        foldAlong: lerp(0, -0.02, t),
      });
    });
    row(3, (t, at, wider) => {
      add({
        row: 5,
        bone: 0,
        at: lerp(0.95, 0.35, t),
        open: lerp(-100, -106, t),
        fold: lerp(-93, -97, t),
        length: lerp(0.36, 0.28, t),
        width: 0.066 * wider,
        layer: 0.046 + 0.004 * at(t),
        order: t,
        foldAcross: lerp(-0.09, -0.13, t),
        foldAlong: lerp(0.08, 0.03, t),
      });
    });
    row(7, (t, at, wider) => {
      add({
        row: 2,
        bone: 2,
        at: lerp(0, 0.95, t),
        open: lerp(-78, -14, t),
        fold: lerp(-92, -88, t),
        length: lerp(0.2, 0.17, t),
        width: 0.044 * wider,
        layer: 0.05 + 0.0015 * (6 - at(t)),
        order: t,
        foldAcross: lerp(0, 0.02, t),
      });
    });
    row(8, (t, at, wider) => {
      add({
        row: 2,
        bone: 1,
        at: 1 - t,
        open: lerp(-80, -98, t),
        fold: lerp(-91, -94, t),
        length: lerp(0.2, 0.21, t),
        width: 0.05 * wider,
        layer: 0.062 + 0.0015 * at(t),
        order: t,
        foldAcross: lerp(0.0, -0.075, t),
      });
    });
    row(9, (t, at, wider) => {
      add({
        row: 3,
        bone: 1,
        at: 1.12 - 1.2 * t,
        open: lerp(-76, -98, t),
        fold: lerp(-88, -94, t),
        length: 0.125,
        width: 0.044 * wider,
        layer: 0.074 + 0.0012 * at(t),
        order: t,
        foldAcross: lerp(0.01, -0.09, t),
        foldAlong: 0.01,
      });
    });
    for (const r of [0, 1])
      row(8, (t, at, wider) => {
        const i = at(t);
        add({
          row: 4,
          bone: r ? 1 : i < 2.5 ? 2 : 1,
          at: r ? 1.06 - 1.15 * t : i < 2.5 ? 0.55 - 0.25 * i : 1.02 - 0.27 * (i - 3),
          open: lerp(-70, -98, t),
          fold: lerp(-84, -94, t),
          length: 0.085,
          width: 0.042 * wider,
          layer: 0.083 + 0.006 * r,
          order: t,
          foldAcross: lerp(0.01, -0.1, t),
          foldAlong: 0.022 + r * 0.03,
        });
      });
    // Scapulars drape over the shoulder joint and hide it.
    row(5, (t, at, wider) => {
      add({
        row: 6,
        bone: 0,
        at: lerp(0.7, 0, t),
        open: lerp(-98, -104, t),
        fold: lerp(-94, -98, t),
        length: 0.2,
        width: 0.062 * wider,
        layer: 0.09 + 0.002 * at(t),
        order: t,
        foldAcross: lerp(-0.08, -0.17, t),
        foldAlong: lerp(0.12, 0.05, t),
      });
    });
  }

  // Part 4: tail, a fan of ten feathers with the central pair on top.
  row(10, (at, _, wider) => {
    const t = at * 2 - 1;
    feather(4, {
      at: 0,
      open: t,
      fold: 0,
      length: 0.52 - 0.05 * Math.abs(t),
      width: 0.05 * wider,
      layer: 0.012 * (1 - Math.abs(t)),
      side: Math.sign(t),
      order: Math.abs(t),
      foldAcross: 0,
      foldAlong: 0,
      bone: 0,
      row: 7,
    });
  });

  // Part 5: legs (u down the leg, v around it), part 6: toes.
  for (const side of [1, -1]) {
    grid(...detail.leg, true, (u, v) => vertex([u, v * 2 * Math.PI, 0, 5], [0, 0, 0, 0], [side, 0, 0, 0]));
    for (const toe of [-0.5, 0, 0.5, Math.PI])
      grid(...detail.toe, true, (u, v) => vertex([u, v * 2 * Math.PI, toe, 6], [0, 0, 0, 0], [side, 0, 0, 0]));
  }

  return { A: new Float32Array(A), B: new Float32Array(B), C: new Float32Array(C), D: new Float32Array(D), index: new Uint16Array(index) };
}

export { buildBirdGeometry };
