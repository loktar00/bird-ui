// Loaded with ?perf=1 only. __perf has the numbers of the last three seconds, "longest" counts since __perf.reset().
// await __sweep(4) moves the mouse through the title, or through all controls, for four seconds and returns the numbers of that time.
{
  const box = document.createElement('div');
  box.style.cssText =
    'position:fixed;left:12px;bottom:12px;z-index:99;padding:8px 12px;border-radius:10px;background:rgba(16,18,24,.86);color:#fff;font:13px/1.5 ui-monospace,Consolas,monospace;white-space:pre;pointer-events:none';
  document.body.append(box);

  let gaps = [],
    work = [],
    longest = 0,
    last = performance.now(),
    shown = 0,
    all = null; // every gap while something is being measured
  const round = v => Math.round(v * 10) / 10,
    at = (list, share) => [...list].sort((a, b) => a - b)[Math.min(list.length - 1, Math.floor(list.length * share))] || 0,
    mean = list => list.reduce((a, b) => a + b, 0) / (list.length || 1),
    report = list => ({
      fps: Math.round(1000 / mean(list)),
      p95ms: round(at(list, 0.95)),
      longest: Math.round(Math.max(0, ...list)),
      birds: BirdUI.flock.birds.length,
      quality: BirdUI.quality,
    });

  const frame = BirdUI.frame;
  BirdUI.frame = function (now) {
    const begin = performance.now();
    frame.call(this, now);
    work.push(performance.now() - begin);
    if (work.length > 180) work.shift();
  };
  window.__perf = {
    fps: 0,
    p95ms: 0,
    longest: 0,
    birds: 0,
    quality: 3,
    reset() {
      gaps = [];
      work = [];
      longest = 0;
    },
  };

  requestAnimationFrame(function tick(now) {
    requestAnimationFrame(tick);
    const gap = now - last;
    last = now;
    gaps.push(gap);
    all?.push(gap);
    if (gaps.length > 180) gaps.shift();
    if (now > 1500) longest = Math.max(longest, gap);
    if (now - shown < 250) return;
    shown = now;
    const p = Object.assign(window.__perf, report(gaps), {
      longest: Math.round(longest),
      inAir: BirdUI.flock.inAir,
      workms: Math.round(mean(work) * 100) / 100,
      workMost: round(Math.max(0, ...work)),
      triangles: BirdUI.stage?.renderer.info.render.triangles || 0,
    });
    box.textContent = `${p.fps} fps   95% under ${p.p95ms} ms   longest ${p.longest} ms\n${p.birds} birds, ${p.inAir} in the air   quality ${p.quality} of 3   script ${p.workms} ms, most ${p.workMost} ms`;
  });

  // Runs something for a while and returns the numbers of exactly that time.
  const measure = async (seconds, begin, step) => {
    all = [];
    const start = performance.now();
    begin?.();
    await new Promise(done =>
      requestAnimationFrame(function next(now) {
        const t = (now - start) / 1000 / seconds;
        if (t >= 1) return done();
        step?.(t);
        requestAnimationFrame(next);
      }),
    );
    const list = all.slice(1);
    all = null;
    return report(list);
  };
  const mouse = (x, y) =>
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, pointerType: 'mouse', bubbles: true }));

  window.__sweep = async (seconds = 4) => {
    scrollTo({ top: 0, behavior: 'instant' });
    const r = document.querySelector('.bird-title, .all').getBoundingClientRect();
    const result = await measure(seconds, null, t => {
      const across = Math.abs((((t * seconds) / 1.3) % 2) - 1); // from end to end in 1.3 seconds, and back
      mouse(r.left + r.width * (0.04 + 0.92 * across), r.top + r.height * (0.5 + 0.3 * Math.sin(t * seconds * 5)));
    });
    mouse(-500, -500);
    return result;
  };
  // Changes to a theme and measures the change.
  window.__change = (theme, seconds = 3) => measure(seconds, () => BirdUI.theme(theme));
}
