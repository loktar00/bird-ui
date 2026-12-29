/* ---- 1. Shapes, nests and branches: laid twig by twig, once, and kept as an image ---- */

import { CLEAN, SEED_SIZE, THEMES } from './themes.js';

/* Everything in this function also runs in background threads, which paint the nests and the ceramic there and listen to
   the song. They get its source text, so it must not use anything from outside except what it is given. */
const workshop = ({ THEMES, CLEAN, SEED_SIZE }) => {
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (a, b, v) => {
    const t = clamp((v - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const TAU = Math.PI * 2;

  // A shape or a painter remembers how it was made, so that it can be sent to the background thread and made again there.
  const planned =
    (name, make) =>
    (...args) =>
      Object.assign(make(...args), { plan: [name, args] });

  const roundRect = planned('roundRect', (x0, y0, w, h, r) => {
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
  });
  const circle = (cx, cy, r) => roundRect(cx - r, cy - r, 2 * r, 2 * r, r);
  const heart = planned('heart', (w, h) => {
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
  });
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

  const TRAY_PAD = 46;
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

  // A line around a shape, in the color of the theme: shown while the pointer is over a clean control.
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
      clean: { shape, rim: options.rim || 6, ...(options.floor === false ? { kind: 'rail', haze: true } : {}), ...options.clean },
    });
  const weave = planned(
    'weave',
    (shape, { rim = 6, floor = true, seed = 1 }) =>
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
      },
  );

  /* A branch: a tapering limb with bark, a few side twigs and buds. from and to are its ends, thick its radius at both. */
  const branch = options => {
    const {
        from: [x, y],
        to: [u, v],
      } = options,
      h = (y + v) / 2;
    return Object.assign(limb(options), { clean: options.clean || (!options.bare && groove(x, h, u)) });
  };
  // The clean style has a slim groove in place of a branch.
  const groove = (from, y, to) => ({ shape: roundRect(from, y - 4.5, to - from, 9, 4.5), rim: 3.2, cove: 4.2, deep: 0.65, haze: true });
  const limb = planned(
    'limb',
    ({ from, to, thick = [3.6, 2], bend = 2, twigs = 3, seed = 1, haze = true, buds = true, ties }) =>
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
      },
  );

  /* The seed cup: a small open basket on the branch. The back of the rim, a heap of seed, then the woven front. */
  const cup = options => Object.assign(basket(options), { clean: bowl(options) });
  const basket = planned(
    'basket',
    ({ x, y, rx = 21, ry = 11, deep = 15, seed = 1, kinds }) =>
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
      },
  );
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

  /* The clean style: glazed ceramic. Every piece is lit once, pixel by pixel, and kept as an image. */

  /* The cross section of a piece, by the distance d from the edge of its floor: negative on the floor, 0 to rim on the lip.
   slope: how steep it is there, pool: where the glaze has run together and is deeper in color, clay: where it is so thin on
   the crest of the lip that the clay shows through, fill: how much of the color of the floor, shade: light lost in corners.
   dish: a recess with a lip. button: a lip with a cushion in it. tile: a loose raised piece. rail: a round ring. */
  const SECTIONS = {
    dish(d, rim, cove) {
      const c = rim * 0.55,
        t = Math.max(0, (d - c) / (rim - c)),
        u = c - d;
      return {
        slope:
          d > c ? -(0.25 * t + 2.1 * Math.pow(t, 2.4)) : 1.75 * ease(0, rim * 0.45, u) * Math.pow(1 - ease(rim * 0.35, c + cove, u), 1.25),
        pool: Math.exp(-(((d + cove * 0.36) / (cove * 0.52)) ** 2)),
        clay: 0.8 * Math.exp(-(((d - c + rim * 0.1) / (rim * 0.115)) ** 2)),
        fill: 1 - ease(c - rim * 0.42, c - rim * 0.16, d),
        shade: 1 - 0.3 * Math.exp(-(((d + cove * 0.2) / (cove * 0.8)) ** 2)),
      };
    },
    button(d, rim) {
      const s = SECTIONS.dish(d, rim, 2),
        t = clamp((-1.4 - d) / 7.5, 0, 1);
      if (d < -1.4) s.slope = -1.7 * Math.pow(1 - t, 1.9) * ease(0, 0.1, t);
      s.pool = 0.9 * Math.exp(-(((d + 1.2) / 1.1) ** 2));
      s.shade = 1 - 0.42 * Math.exp(-(((d + 1.1) / 1.2) ** 2));
      return s;
    },
    tile(d) {
      const t = clamp(1 + d / 3.6, 0, 1);
      return {
        slope: -(0.15 * t + 2.3 * Math.pow(t, 2.2)) + 0.2 * Math.exp(-(((d + 7) / 2.4) ** 2)),
        pool: 0.35 * Math.exp(-(((d + 8) / 3) ** 2)),
        clay: 0.5 * Math.exp(-(((d + 3.1) / 0.8) ** 2)),
        fill: 1,
        shade: 1,
      };
    },
    rail(d, rim) {
      const t = (d - rim / 2) / (rim / 2);
      return {
        slope: -t / Math.sqrt(1.1 - Math.min(t * t, 1)),
        pool: 0,
        clay: 0.75 * Math.exp(-(((t + 0.05) / 0.26) ** 2)),
        fill: 0,
        shade: 1,
      };
    },
  };
  const sections = {};
  const section = (kind, rim, cove) =>
    (sections[[kind, rim, cove]] ??= (() => {
      const low = -(cove + 9),
        n = Math.ceil((rim + 2 - low) * 8),
        out = { low, n };
      for (const k of ['slope', 'pool', 'clay', 'fill', 'shade']) out[k] = new Float32Array(n + 1);
      for (let i = 0; i <= n; i++) {
        const s = SECTIONS[kind](Math.min(low + i / 8, rim), rim, cove);
        for (const k in s) out[k][i] = s[k];
      }
      return out;
    })());

  const hexOf = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)),
    blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
  /* The glaze of a theme. Without light from anywhere else, a flat floor shows exactly the color written in the theme.
   Disabled pieces are fired but not glazed: matte, pale and without the bright line of clay. */
  function glazeOf(theme, tint, off) {
    const c = CLEAN[theme],
      at = name => hexOf(c[name]),
      page = hexOf(THEMES[theme].css.page),
      tile = tint.startsWith('tile');
    let glaze = at(tile ? 'tile' : 'glaze'),
      fill = at(
        { level: c.level ? 'level' : 'on', base: 'fill', tile: 'tile', face: 'face' }[tint] || (/danger/.test(tint) ? 'danger-on' : 'on'),
      ),
      pool =
        tint === 'level'
          ? tone(fill, 0.8)
          : at(
              tint === 'face' || (tile && tint === 'tile')
                ? 'fill'
                : /danger/.test(tint)
                  ? 'danger-pool'
                  : /on$/i.test(tint)
                    ? 'on-pool'
                    : 'pool',
            ),
      clay = at('clay');
    if (off) {
      glaze = blend(glaze, page, 0.45);
      fill = blend(fill, page, 0.42);
      pool = blend(fill, pool, 0.22);
      clay = blend(clay, page, 0.62);
    }
    return {
      glaze,
      fill,
      pool,
      clay,
      gloss: off ? 0 : (c.gloss ?? 1),
      glow: c.glow || [1, 1, 1],
      speck: c.speck,
      moon: !!c.moon,
      airy: tint === 'base' || tint === 'face' ? c.airy || 1 : 1,
    };
  }
  const LIGHT = [-0.5, -0.56, 0.661],
    HALF = [-0.2745, -0.3074, 0.9111],
    LINEAR = Float32Array.from({ length: 256 }, (_, i) => Math.pow(i / 255, 2.2)),
    SCREEN = Uint8ClampedArray.from({ length: 4097 }, (_, i) => Math.pow(i / 4096, 1 / 2.2) * 255);
  const TIGHT = Float32Array.from({ length: 1025 }, (_, i) => Math.pow(i / 1024, 70)),
    WIDE = Float32Array.from({ length: 1025 }, (_, i) => Math.pow(i / 1024, 11));

  const boundsOf = shape => {
    if (shape.rect) {
      const [x, y, w, h] = shape.rect;
      return [x, y, x + w, y + h];
    }
    const p = shape.loops[0].points,
      xs = p.map(q => q[0]),
      ys = p.map(q => q[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  };
  const grow = (g, shape, out) => {
    g.beginPath();
    for (const l of shape.loops) {
      walk(l, l.inner ? -out : out).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
      g.closePath();
    }
  };

  /* piece: { shape, kind, rim, cove, tint, drop, only }. drop: the strength of its shadow on what lies below.
   only: nothing but the colored glaze in the recess, to lay over a piece that is drawn already. */
  function* glazed(g, piece, theme, off) {
    off ||= piece.off;
    const b = boundsOf(piece.shape),
      {
        shape,
        kind = 'dish',
        rim = 6,
        cove = clamp(Math.min(b[2] - b[0], b[3] - b[1]) * 0.17, 5, 9),
        tint = 'base',
        only = false,
        deep = 1,
      } = piece,
      wood = THEMES[theme].wood,
      c = glazeOf(theme, tint, off),
      raised = kind === 'tile',
      edge = raised ? 0 : rim,
      drop = (piece.drop ?? 1) * (off ? 0.5 : 1);
    g.fillStyle = g.strokeStyle = '#000';
    if (!only && drop) {
      const solid =
        kind === 'rail'
          ? () => {
              g.lineWidth = rim - 1;
              trace(g, walk(shape.loops[0], rim / 2), true);
              g.stroke();
            }
          : () => {
              grow(g, shape, edge - 0.6);
              g.fill();
            };
      if (wood.haze && piece.haze)
        shadowOf(g, rgba(wood.haze, 0.34), 24, 0, -7, () => {
          g.lineWidth = 14;
          trace(g, walk(shape.loops[0], 2), true);
          g.stroke();
        });
      if (raised) {
        shadowOf(g, rgba(wood.shade, wood.drop * 1.1 * drop), 6, 2.6, 3.4, solid);
        shadowOf(g, rgba(wood.shade, wood.drop * 0.9 * drop), 1.6, 0.6, 0.9, solid);
      } else {
        shadowOf(g, rgba(wood.shade, wood.drop * 0.75 * drop), 16, 5, 8, solid);
        shadowOf(g, rgba(wood.shade, wood.drop * 0.95 * drop), 4, 1.5, 2.2, solid);
      }
      yield;
    }
    const s = g.scaling,
      X = Math.floor(b[0] - edge - 1),
      Y = Math.floor(b[1] - edge - 1),
      W = Math.ceil((b[2] + edge + 1 - X) * s),
      H = Math.ceil((b[3] + edge + 1 - Y) * s),
      stride = W + 2,
      field = new Float32Array(stride * (H + 2));
    // Distances first, then the light: the surface leans the way the distance grows.
    if (shape.rect) {
      const [x0, y0, w, h, r] = shape.rect,
        cx = x0 + w / 2,
        cy = y0 + h / 2,
        hx = w / 2 - r,
        hy = h / 2 - r;
      for (let j = 0, o = 0; j < H + 2; j++) {
        const dy = Math.abs((j - 0.5) / s + Y - cy) - hy;
        for (let i = 0; i < stride; i++, o++) {
          const dx = Math.abs((i - 0.5) / s + X - cx) - hx;
          field[o] = (dx > 0 && dy > 0 ? Math.sqrt(dx * dx + dy * dy) : Math.max(dx, dy)) - r;
        }
      }
    } else {
      for (let j = 0, o = 0; j < H + 2; j++) {
        for (let i = 0; i < stride; i++, o++) field[o] = shape((i - 0.5) / s + X, (j - 0.5) / s + Y);
        if (j % 6 === 5) yield;
      }
      // Soften the crease where two sides of a pointed shape meet.
      for (let n = 0; n < 5; n++) {
        const old = field.slice();
        for (let j = 1; j <= H; j++)
          for (let i = 1, o = j * stride + 1; i <= W; i++, o++)
            if (old[o] < 1) {
              const v = (old[o - 1] + old[o + 1] + old[o - stride] + old[o + stride]) / 4;
              field[o] = mix(old[o], v, ease(1, -2, old[o]));
            }
        yield;
      }
    }
    yield;
    const { low, n, slope, pool, clay, fill, shade } = section(kind, rim, cove),
      crest = rim * 0.55,
      sheet = newCanvas(W, H);
    const paint = sheet.getContext('2d', inMemory),
      image = paint.createImageData(W, H),
      out = image.data,
      [G, F, P, C] = [c.glaze, c.fill, c.pool, c.clay].map(q => q.map(v => LINEAR[Math.round(v)]));
    const sky = off ? 0.62 : 0.5,
      sun = 1 - sky,
      flat = sky + sun * LIGHT[2],
      tight = c.gloss * 0.34,
      wide = c.gloss * 0.13,
      flatWide = WIDE[Math.round(HALF[2] * 1024)] * wide,
      hollow = kind === 'dish' ? deep : kind === 'button' ? 0.35 : 0;
    const near = rim + cove * 0.3,
      far = cove * 1.7,
      jump = k => Math.round(-0.75 * k * s) * stride + Math.round(-0.66 * k * s),
      close = jump(near),
      wideJump = jump(far),
      size = field.length,
      bright = Math.max(...P),
      hue = P.map(v => 1 - ((c.moon ? 0.12 : 0.34) * v) / bright),
      mid = [W / 2, H / 2],
      plain = Math.min(low, hollow ? -cove * 1.7 - far - 1 : low),
      floor = P.map((v, i) => (mix(mix(G[i], F[i], fill[0]), v, pool[0] * fill[0] * 0.85) * (sky * shade[0] + sun * LIGHT[2])) / flat);
    let steps = 0;
    for (let j = 0, q = 0; j < H; j++) {
      for (let i = 0; i < W; i++, q += 4) {
        const o = (j + 1) * stride + i + 1,
          d = field[o];
        let alpha = (edge - d) * s + 0.5;
        if (alpha <= 0) continue;
        if (kind === 'rail') alpha = Math.min(alpha, d * s + 0.5);
        if (only) alpha = Math.min(alpha, 1 - ease(-0.8, 0.5, d - crest + rim * 0.4));
        if (alpha <= 0) continue;
        const grain =
            1 +
            ((Math.imul(Math.imul(i + 71, 374761393) ^ Math.imul(j + 29, 668265263), 1274126177) >>> 24) / 255 - 0.5) *
              (off ? 0.05 : 0.012),
          sheen = 1 + 0.045 * ((i - mid[0]) / W + (1.2 * (j - mid[1])) / H);
        // Most of a large floor is flat and out of every shadow.
        if (d < plain) {
          const t = sheen * grain * 4096;
          out[q] = SCREEN[Math.min(floor[0] * t, 4096) | 0];
          out[q + 1] = SCREEN[Math.min(floor[1] * t, 4096) | 0];
          out[q + 2] = SCREEN[Math.min(floor[2] * t, 4096) | 0];
          out[q + 3] = 255;
          continue;
        }
        steps++;
        const k = clamp(Math.round((d - low) * 8), 0, n),
          lean = slope[k] * (off ? 0.8 : d < crest ? c.airy : 1);
        let nx = 0,
          ny = 0,
          nz = 1,
          side = 1;
        if (lean > 0.004 || lean < -0.004) {
          const gx = field[o + 1] - field[o - 1],
            gy = field[o + stride] - field[o - stride],
            l = Math.sqrt(gx * gx + gy * gy) || 1;
          nx = (-gx / l) * lean;
          ny = (-gy / l) * lean;
          nz = 1 / Math.sqrt(1 + nx * nx + ny * ny);
          nx *= nz;
          ny *= nz;
          if (c.moon && k * 0.125 + low > crest - 3) side = 0.42 + 0.58 * ease(-0.5, 0.75, -(gx * 0.66 + gy * 0.75) / l);
        }
        let dark = 0;
        if (hollow && d < crest) {
          const a = o + close,
            e = o + wideJump,
            fa = a < 0 ? 9 : field[a],
            fe = e < 0 ? 9 : field[e];
          dark =
            hollow *
            c.airy *
            ease(crest, crest - 1.6, d) *
            ((c.moon ? 0.36 : 0.45) * ease(-cove * 0.6, crest + 0.5, fa) + 0.16 * ease(-cove * 1.7, crest, fe));
        }
        const sunny = Math.max(nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2], 0) * (1 - dark),
          half = (clamp(nx * HALF[0] + ny * HALF[1] + nz * HALF[2], 0, 1) * 1024) | 0;
        const light = ((sky * shade[k] * (0.72 + 0.28 * nz) * (1 - dark * 0.35) + sun * sunny) / flat) * sheen,
          shine = (TIGHT[half] * tight + WIDE[half] * wide - flatWide) * (1 - dark);
        const f = fill[k],
          p = pool[k] * f * 0.85,
          m = only ? 0 : clay[k] * 0.9 * side;
        for (let v = 0; v < 3; v++) {
          let a = G[v] + (F[v] - G[v]) * f;
          a += (P[v] - a) * p;
          a += (C[v] - a) * m;
          out[q + v] = SCREEN[clamp((a * (light < 1 ? 1 - (1 - light) * hue[v] : light) * grain + shine * c.glow[v]) * 4096, 0, 4096) | 0];
        }
        out[q + 3] = 255 * Math.min(alpha, 1);
      }
      if (steps > 3000) {
        steps = 0;
        yield;
      }
    }
    paint.putImageData(image, 0, 0);
    g.drawImage(sheet, X, Y, W / s, H / s);
    // Iron specks in stoneware.
    if (c.speck && !only) {
      const roll = dice(Math.round(W * 31 + H * 17 + b[0]));
      g.save();
      for (let k = Math.round((W * H) / s / s / 75); k > 0; k--) {
        const x = Math.round(roll(1, W - 1)),
          y = Math.round(roll(1, H - 1)),
          d = field[(y + 1) * stride + x + 1];
        if (d > edge - 1 || (kind === 'rail' && d < 1)) continue;
        const r = roll(0.22, 0.62);
        g.fillStyle = rgba(c.speck, roll(0.12, 0.42) * (off ? 0.6 : 1));
        g.beginPath();
        g.ellipse(X + x / s, Y + y / s, r, r * roll(0.6, 1), roll(0, 3), 0, TAU);
        g.fill();
      }
      g.restore();
    }
    yield;
  }

  /* The seed cup: a small thrown bowl with a heap of seed in it. */
  const bowl = planned('bowl', ({ x, y, rx = 21, ry = 11, deep = 15, seed = 1 }) => ({
    box: [x - rx - 3, y - ry - 6, x + rx + 3, y + ry + deep],
    paint: function* (g, theme, off) {
      const c = glazeOf(theme, 'tile', off),
        wood = THEMES[theme].wood,
        kinds = THEMES[theme].seed,
        roll = dice(seed * 6151),
        low = y + ry + deep * 0.52,
        night = THEMES[theme].light.night;
      const body = () => {
          g.beginPath();
          g.ellipse(x, y, rx, ry, 0, Math.PI, TAU);
          g.bezierCurveTo(x + rx * 0.96, y + deep * 0.85, x + rx * 0.58, low, x + rx * 0.34, low);
          g.lineTo(x - rx * 0.34, low);
          g.bezierCurveTo(x - rx * 0.58, low, x - rx * 0.96, y + deep * 0.85, x - rx, y);
          g.closePath();
        },
        solid = () => {
          body();
          g.fill();
        };
      const tone2 = (a, k) => rgba(k > 1 ? blend(a, [255, 255, 255], k - 1) : tone(a, k));
      g.fillStyle = g.strokeStyle = '#000';
      shadowOf(g, rgba(wood.shade, wood.drop), 10, 5, 6, solid);
      shadowOf(g, rgba(wood.shade, wood.drop * 1.1), 3, 1.4, 2, solid);
      const side = g.createLinearGradient(x - rx, 0, x + rx, 0),
        wall = c.glaze;
      for (const [t, k] of [
        [0, 0.9],
        [0.16, 1.02],
        [0.3, 1.1],
        [0.52, 0.96],
        [0.82, 0.76],
        [1, 0.7],
      ])
        side.addColorStop(t, tone2(wall, night ? 0.4 + k * 0.6 : k));
      g.fillStyle = side;
      body();
      g.fill();
      g.save();
      body();
      g.clip();
      const down = g.createLinearGradient(0, y + 2, 0, low);
      down.addColorStop(0, rgba(c.pool, 0));
      down.addColorStop(0.7, rgba(c.pool, 0.35));
      down.addColorStop(0.9, rgba(c.pool, 0.85));
      down.addColorStop(0.92, rgba(c.clay, 0.9));
      down.addColorStop(1, rgba(tone(c.clay, 0.7), 0.9));
      g.fillStyle = down;
      g.fillRect(x - rx, y, rx * 2, low - y);
      if (!off) {
        g.globalAlpha = night ? 0.5 : 0.75;
        g.lineCap = 'round';
        g.lineWidth = 2.2;
        g.strokeStyle = rgba(
          c.glow.map(v => v * 255),
          0.75,
        );
        g.filter = `blur(${0.8 * g.scaling}px)`;
        g.beginPath();
        g.moveTo(x - rx * 0.66, y + ry * 0.95);
        g.quadraticCurveTo(x - rx * 0.6, y + ry * 1.2, x - rx * 0.44, y + ry * 1.45);
        g.stroke();
        g.filter = 'none';
      }
      g.restore();
      yield;
      // Inside: the far wall in shade on the left, lit on the right, then the seed.
      const inner = glazeOf(theme, 'base', off),
        hole = g.createLinearGradient(x - rx, y - ry, x + rx, y + ry);
      hole.addColorStop(0, tone2(inner.pool, 0.7));
      hole.addColorStop(0.6, tone2(inner.pool, 0.95));
      hole.addColorStop(1, tone2(inner.fill, 1.05));
      g.save();
      g.beginPath();
      g.ellipse(x, y, rx - 1, ry - 0.8, 0, 0, TAU);
      g.fillStyle = hole;
      g.fill();
      g.clip();
      const grains = [];
      for (let n = 0; n < 84; n++) {
        const a = roll(0, TAU),
          r = Math.sqrt(roll()) * 0.84;
        grains.push([x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r + 2 - (1 - r) * 5.5, n]);
      }
      grains.sort((a, b) => a[1] - b[1]);
      for (const [sx, sy, n] of grains)
        paintSeed(g, sx, sy, SEED_SIZE[kinds[n % kinds.length]] * 0.98, roll(0, TAU), kinds[n % kinds.length], wood);
      g.lineWidth = 5;
      shadowOf(g, rgba(wood.shade, 0.45), 4, 2, 2.5, () => {
        g.beginPath();
        g.ellipse(x, y, rx + 1, ry + 1, 0, 0, TAU);
        g.stroke();
      });
      g.restore();
      yield;
      // The lip: glaze, the line of clay on its crest and a light on the side of the sun.
      g.lineWidth = 2.6;
      const lip = g.createLinearGradient(x - rx, y - ry, x + rx * 0.7, y + ry);
      lip.addColorStop(0, tone2(wall, 1.12));
      lip.addColorStop(1, tone2(wall, 0.8));
      g.strokeStyle = lip;
      g.beginPath();
      g.ellipse(x, y, rx - 0.6, ry - 0.4, 0, 0, TAU);
      g.stroke();
      g.lineWidth = 0.95;
      g.strokeStyle = rgba(c.clay, 0.95);
      g.beginPath();
      g.ellipse(x, y, rx - 0.3, ry - 0.2, 0, 0, TAU);
      g.stroke();
      if (!off) {
        g.lineWidth = 0.9;
        g.lineCap = 'round';
        g.strokeStyle = rgba(
          c.glow.map(v => v * 255),
          0.9,
        );
        g.beginPath();
        g.ellipse(x, y, rx - 1.5, ry - 1.3, 0, Math.PI * 0.86, Math.PI * 1.34);
        g.stroke();
      }
      yield;
    },
  }));

  // A picture of one or more ceramic pieces, only as large as they are.
  function* drawGlaze(pieces, theme, off, scale) {
    const box = [1e9, 1e9, -1e9, -1e9];
    if (!pieces.length) return { canvas: newCanvas(1, 1), box: [0, 0, 1, 1] };
    for (const p of pieces) {
      const b = p.box || boundsOf(p.shape),
        pad = (p.kind === 'tile' ? 2 : (p.rim ?? 6)) + (p.only ? 1 : p.haze && THEMES[theme].wood.haze ? 38 : p.kind === 'tile' ? 10 : 24);
      box[0] = Math.min(box[0], b[0] - pad);
      box[1] = Math.min(box[1], b[1] - pad);
      box[2] = Math.max(box[2], b[2] + pad);
      box[3] = Math.max(box[3], b[3] + pad);
    }
    const [x, y] = box.map(Math.floor),
      w = Math.ceil(box[2]) - x,
      h = Math.ceil(box[3]) - y,
      [canvas, g] = sheetOf(x, y, w, h, scale);
    yield;
    for (const p of pieces) {
      g.save();
      yield* p.paint ? p.paint(g, theme, off) : glazed(g, p, theme, off);
      g.restore();
    }
    return { canvas, box: [x, y, w, h] };
  }
  function* drawArt(painters, width, height, theme, scale) {
    const [canvas, g] = sheetOf(-TRAY_PAD, -TRAY_PAD, width + TRAY_PAD * 2, height + TRAY_PAD * 2, scale);
    yield;
    for (const paint of painters) {
      g.save();
      yield* paint(g, THEMES[theme].wood);
      g.restore();
    }
    return { canvas, box: [-TRAY_PAD, -TRAY_PAD, width + TRAY_PAD * 2, height + TRAY_PAD * 2] };
  }
  // The pictures are drawn by the processor, not the graphics chip, which is busy with the birds.
  const newCanvas = (w, h) =>
      typeof OffscreenCanvas === 'undefined'
        ? Object.assign(document.createElement('canvas'), { width: w, height: h })
        : new OffscreenCanvas(w, h),
    inMemory = { willReadFrequently: true };
  function sheetOf(x, y, w, h, scale) {
    const canvas = newCanvas(Math.round(w * scale), Math.round(h * scale)),
      g = canvas.getContext('2d', inMemory);
    g.scaling = scale;
    g.scale(scale, scale);
    g.translate(-x, -y);
    return [canvas, g];
  }

  // One order: the pictures of a control in one style and one theme. Painters pause now and then, for pages without a background thread.
  function* paintOrder({ style, sets, theme, off, width, height, scale }) {
    const pictures = [];
    for (const set of sets)
      pictures.push(style === 'nest' ? yield* drawArt(set, width, height, theme, scale) : yield* drawGlaze(set, theme, off, scale));
    return pictures;
  }
  const MAKERS = { roundRect, heart, weave, limb, basket, bowl };
  const pack = v =>
    v?.plan
      ? { made: v.plan[0], from: pack(v.plan[1]) }
      : Array.isArray(v)
        ? v.map(pack)
        : v && typeof v === 'object'
          ? Object.fromEntries(Object.entries(v).map(([k, w]) => [k, pack(w)]))
          : v;
  const unpack = v =>
    v?.made
      ? MAKERS[v.made](...unpack(v.from))
      : Array.isArray(v)
        ? v.map(unpack)
        : v && typeof v === 'object'
          ? Object.fromEntries(Object.entries(v).map(([k, w]) => [k, unpack(w)]))
          : v;

  /* How loud a song is, 30 times a second in 32 bands from low to high notes, one byte each. */
  const SONG = { rate: 30, bands: 32, low: 55, high: 9000, sample: 22050 };
  function* listenTo({ samples }) {
    const N = 1024,
      count = Math.floor((samples.length / SONG.sample) * SONG.rate),
      out = new Uint8Array(count * SONG.bands),
      re = new Float32Array(N),
      im = new Float32Array(N),
      smooth = new Float32Array(N / 2),
      width = SONG.sample / N;
    const taper = Float32Array.from({ length: N }, (_, i) => 0.42 - 0.5 * Math.cos((TAU * i) / N) + 0.08 * Math.cos((2 * TAU * i) / N)),
      cos = Float32Array.from({ length: N / 2 }, (_, i) => Math.cos((TAU * i) / N)),
      sin = Float32Array.from({ length: N / 2 }, (_, i) => -Math.sin((TAU * i) / N));
    const flip = Uint16Array.from({ length: N }, (_, i) => {
        let r = 0;
        for (let b = 1, c = N >> 1; b < N; b <<= 1, c >>= 1) if (i & b) r |= c;
        return r;
      }),
      edge = i => (SONG.low * Math.pow(SONG.high / SONG.low, i / SONG.bands)) / width;
    for (let f = 0; f < count; f++) {
      const from = Math.floor((f * SONG.sample) / SONG.rate) - N / 2;
      for (let i = 0; i < N; i++) {
        const s = samples[from + i] || 0;
        re[flip[i]] = s * taper[i];
        im[flip[i]] = 0;
      }
      for (let size = 2; size <= N; size *= 2)
        for (let half = size / 2, step = N / size, a = 0; a < N; a += size)
          for (let k = 0, t = 0; k < half; k++, t += step) {
            const p = a + k,
              q = p + half,
              x = re[q] * cos[t] - im[q] * sin[t],
              y = re[q] * sin[t] + im[q] * cos[t];
            re[q] = re[p] - x;
            im[q] = im[p] - y;
            re[p] += x;
            im[p] += y;
          }
      for (let i = 0; i < N / 2; i++) smooth[i] = smooth[i] * 0.36 + (Math.sqrt(re[i] * re[i] + im[i] * im[i]) / N) * 0.64;
      for (let b = 0; b < SONG.bands; b++) {
        const lo = Math.floor(edge(b)),
          hi = Math.max(edge(b + 1), lo + 1);
        let sum = 0,
          k = 0;
        for (let j = lo; j < hi; j++, k++) sum += clamp((20 * Math.log10(smooth[j] + 1e-9) + 82) / 64, 0, 1);
        out[f * SONG.bands + b] = (255 * sum) / k;
      }
      if (f % 8 === 7) yield;
    }
    return out;
  }

  return { SONG, TRAY_PAD, roundRect, circle, heart, outline, nest, branch, groove, cup, paintOrder, listenTo, pack, unpack };
};

const given = { THEMES, CLEAN, SEED_SIZE };
const { SONG, TRAY_PAD, roundRect, circle, heart, outline, nest, branch, groove, cup, paintOrder, listenTo, pack, unpack } =
  workshop(given);
// The program of a background thread. It answers every order with a list of pictures, or with the loudness of a song.
const THREAD = () => `'use strict'; const { paintOrder, listenTo, unpack } = (${workshop})(${JSON.stringify(given)});
      onmessage = ({ data: { kind, data } }) => { const work = kind === 'song' ? listenTo(data) : paintOrder(unpack(data)); let step; do step = work.next(); while (!step.done);
        if (kind === 'song') return postMessage(step.value, [step.value.buffer]); const pictures = step.value.map(p => ({ box: p.box, bitmap: p.canvas.transferToImageBitmap() })); postMessage(pictures, pictures.map(p => p.bitmap)); };`;

export { SONG, THREAD, TRAY_PAD, branch, circle, cup, groove, heart, listenTo, nest, outline, pack, paintOrder, roundRect, unpack };
