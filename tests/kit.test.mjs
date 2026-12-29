// The behavior of the kit beyond single controls, and the files that are shipped.
import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { after, before, test } from 'node:test';
import { end, open, read, root, settled, start } from './helpers.mjs';

before(start);
after(end);

const form = `<!doctype html><title>x</title><body style="padding:80px"><h1 data-birds="title" data-height="160">Bird</h1>
  <input type="checkbox" id="on" data-birds="toggle" checked aria-label="on"><input type="checkbox" id="off" data-birds checked disabled aria-label="off">
  <input type="range" id="rating" min="0" max="5" value="5" data-birds="rating" aria-label="rating">
  <script src="/dist/bird-ui.js"></script><script>BirdUI.start()</script>`;
const count = (page, id, what) =>
  page.evaluate(
    ([id, what]) =>
      BirdUI.controls.find(c => (id ? c.el.id === id : c.places)).birds.filter(b => (what === 'away' ? b.scare : b.mode !== 'perch'))
        .length,
    [id, what],
  );
const spelled = async page => {
  await page.waitForFunction(() => BirdUI.controls[0].phase === 'spelled');
  await settled(page);
  await page.waitForFunction(() => BirdUI.flock.birds.every(b => !b.meal));
};
const middle = async (page, selector) => {
  const b = await page.locator(selector).boundingBox();
  return [b.x + b.width / 2, b.y + b.height / 2, b];
};

test('shy birds make room for the mouse, keep the shape and come back', async () => {
  const page = await open('/form.html', { html: form });
  await spelled(page);
  const [, y, b] = await middle(page, '#on'),
    x = b.x + b.width - b.height / 2,
    all = await page.evaluate(() => BirdUI.controls.find(c => c.el.id === 'on').birds.length);
  await page.mouse.move(x - 90, y);
  await page.mouse.move(x, y, { steps: 12 });
  await page.waitForTimeout(120);
  const away = await count(page, 'on', 'away');
  assert.ok(away >= 1 && away <= all * 0.34, `${away} of ${all} away`);
  // The mouse rests: everybody is back soon, and nobody leaves again.
  await page.waitForTimeout(3200);
  assert.equal(await count(page, 'on', 'flying'), 0);
  await page.waitForTimeout(1500);
  assert.equal(await count(page, 'on', 'flying'), 0);
  // A click works at once.
  await page.mouse.click(x, y);
  assert.equal(await page.isChecked('#on'), false);
  await settled(page);
  assert.deepEqual(page.wrong, []);
});

test('a sweep through the title sends up a wave, then it spells the word again', async () => {
  const page = await open('/form.html', { html: form });
  await spelled(page);
  const [, y, b] = await middle(page, '.bird-title'),
    before = await page.evaluate(() => BirdUI.controls[0].birds.length);
  await page.mouse.move(b.x + 100, y);
  for (let i = 1; i <= 20; i++) {
    await page.mouse.move(b.x + 100 + ((b.width - 200) * i) / 20, y);
    await page.waitForTimeout(20);
  }
  const flying = await count(page, '', 'flying');
  assert.ok(flying > before * 0.2, `${flying} of ${before}`);
  await page.mouse.move(5, 5);
  await page.waitForTimeout(3500);
  assert.equal(await count(page, '', 'flying'), 0);
  assert.equal(await page.evaluate(() => BirdUI.controls[0].birds.length), before);
});

test('new seed lifts the birds, and they come back to eat it', async () => {
  const page = await open('/form.html', { html: form });
  await spelled(page);
  await page.evaluate(() => BirdUI.controls[0].el.dispatchEvent(new Event('throwseed')));
  await page.waitForFunction(() => BirdUI.controls[0].birds.every(b => b.aloft));
  await page.waitForFunction(() => BirdUI.controls[0].birds.every(b => b.mode === 'perch'));
  await page.waitForFunction(() => BirdUI.controls[0].grains.length === 0);
  assert.deepEqual(page.wrong, []);
});

test('sleeping birds, touch and reduced motion: nobody flies off', async () => {
  let page = await open('/form.html', { html: form });
  await spelled(page);
  let [x, y] = await middle(page, '#off');
  await page.mouse.move(x - 60, y);
  await page.mouse.move(x, y, { steps: 10 });
  await page.waitForTimeout(150);
  assert.equal(await count(page, 'off', 'flying'), 0);
  [x, y] = await middle(page, '#rating');
  await page.mouse.move(x, y, { steps: 10 });
  await page.waitForTimeout(150);
  assert.equal(await count(page, 'rating', 'away'), 0);

  page = await open('/form.html', { html: form, hasTouch: true });
  await spelled(page);
  [x, y] = await middle(page, '.bird-title');
  await page.touchscreen.tap(x, y);
  await page.waitForTimeout(150);
  assert.equal(await count(page, '', 'flying'), 0);

  page = await open('/form.html', { html: form, reducedMotion: 'reduce' });
  await page.waitForTimeout(600);
  assert.equal(await page.evaluate(() => BirdUI.flock.birds.length > 30 && BirdUI.controls[0].grains.length), 0);
  await page.mouse.move(x, y);
  await page.mouse.move(x + 50, y, { steps: 10 });
  await page.waitForTimeout(150);
  assert.equal(await count(page, '', 'flying'), 0);
});

test('every theme in both styles: values stay, the title is spelled, birds are shy and come back', async () => {
  const page = await open('/form.html', { html: form });
  await spelled(page);
  for (const theme of await page.evaluate(() => BirdUI.themes))
    for (const style of ['clean', 'nest']) {
      const name = `${theme}, ${style}`;
      await page.evaluate(([t, s]) => BirdUI.theme(t).style(s), [theme, style]);
      await page.waitForFunction(() => BirdUI.controls[0].phase === 'spelled');
      await settled(page);
      assert.deepEqual(
        await page.evaluate(() => [
          BirdUI.theme(),
          BirdUI.style(),
          document.getElementById('on').checked,
          document.getElementById('rating').value,
        ]),
        [theme, style, true, '5'],
      );
      const spelledBy = await page.evaluate(() => [
        BirdUI.controls[0].birds.length,
        BirdUI.controls[0].places.length,
        BirdUI.controls[0].birds.every(b => BirdUI.flock.fits(b, b.spot)),
      ]);
      assert.ok(spelledBy[0] === spelledBy[1] && spelledBy[0] > 60 && spelledBy[2], `${name}: ${spelledBy}`);
      await page.waitForFunction(() =>
        BirdUI.controls.every(
          c =>
            !c.layers || Object.values(c.layers).every(l => l[BirdUI.style()].slots[l[BirdUI.style()].on].key.startsWith(BirdUI.theme())),
        ),
      );

      for (const [id, selector] of [
        ['', '.bird-title'],
        ['on', '#on'],
      ]) {
        const [x, y, b] = await middle(page, selector),
          from = id ? x + b.width / 2 - b.height / 2 : x;
        for (let i = 0; i <= 10; i++) {
          await page.mouse.move(from - 80 + i * 8, y);
          await page.waitForTimeout(16);
        }
        await page.waitForTimeout(120);
        const [away, all] = [
          await count(page, id, 'away'),
          await page.evaluate(id => BirdUI.controls.find(c => (id ? c.el.id === id : c.places)).birds.length, id),
        ];
        assert.ok(away > 0, `${name}: nobody left ${selector}`);
        if (id) assert.ok(away <= all * 0.34, `${name}: ${away} of ${all} left`);
        await page.mouse.move(5, 5);
        await settled(page);
      }
    }
  await settled(page);
  assert.equal(await page.evaluate(() => BirdUI.flock.birds.every(b => b.species === 6)), true, 'only crows are left');
  await page.evaluate(() => {
    const lose = BirdUI.stage.renderer.getContext().getExtension('WEBGL_lose_context');
    lose.loseContext();
    setTimeout(() => lose.restoreContext(), 200);
  });
  await page.waitForTimeout(900);
  assert.equal(await page.evaluate(() => BirdUI.stage.lost), false);
  assert.deepEqual(
    page.wrong.filter(w => !/context/i.test(w)),
    [],
  );
});

// Counts background threads and addresses that are still alive.
const counting = () => {
  window.alive = { threads: 0, addresses: 0 };
  const { createObjectURL, revokeObjectURL } = URL,
    { terminate } = Worker.prototype;
  window.Worker = class extends Worker {
    constructor(...a) {
      super(...a);
      alive.threads++;
    }
  };
  Worker.prototype.terminate = function () {
    alive.threads--;
    terminate.call(this);
  };
  URL.createObjectURL = blob => (alive.addresses++, createObjectURL.call(URL, blob));
  URL.revokeObjectURL = address => (alive.addresses--, revokeObjectURL.call(URL, address));
};
test('stop() ends the background threads and frees their addresses, also in the middle of the work', async () => {
  const page = await open('/form.html', { html: form, before: counting });
  assert.deepEqual(await page.evaluate(() => [alive.threads > 0, alive.addresses]), [true, 1]);
  await settled(page);
  assert.deepEqual(await page.evaluate(() => (BirdUI.stop(), { ...alive })), { threads: 0, addresses: 0 });
  for (const wait of [0, 5, 40, 150]) {
    await page.evaluate(async wait => {
      BirdUI.start({ theme: 'crows' });
      await new Promise(done => setTimeout(done, wait));
      BirdUI.stop();
    }, wait);
    assert.deepEqual(await page.evaluate(() => ({ ...alive })), { threads: 0, addresses: 0 });
  }
  await page.waitForTimeout(500);
  assert.equal(await page.locator('canvas, .bird-ui').count(), 0);
  assert.deepEqual(
    page.wrong.filter(w => !/context/i.test(w)),
    [],
  );
});

test('a strict Content-Security-Policy: nests are painted without threads, and with them if they are allowed', async () => {
  const strict = "default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'",
    html = form.replace('<script>BirdUI.start()</script>', '<script src="/begin.js"></script>').replace(' style="padding:80px"', ''),
    files = { '/begin.js': 'BirdUI.start()' };
  for (const [policy, threads] of [
    [strict, false],
    [strict + '; worker-src blob:', true],
  ]) {
    const page = await open('/strict.html', { html, files, policy });
    await settled(page);
    await page.waitForFunction(() =>
      BirdUI.controls.every(c => !c.layers || Object.values(c.layers).every(l => l.nest.slots[l.nest.on].key)),
    );
    const [helpers, ink, wide] = await page.evaluate(() => {
      const c = BirdUI.controls.find(c => c.el.id === 'on'),
        tray = c.layers.nest.nest.slots[c.layers.nest.nest.on].canvases[0],
        copy = Object.assign(document.createElement('canvas'), { width: tray.width, height: tray.height }).getContext('2d');
      copy.drawImage(tray, 0, 0);
      return [
        BirdUI.helpers.length,
        copy.getImageData(0, 0, tray.width, tray.height).data.filter((v, i) => i % 4 === 3 && v > 200).length,
        c.host.getBoundingClientRect().width,
      ];
    });
    assert.equal(helpers > 0, threads);
    assert.ok(ink > 5000, `${ink} painted`);
    assert.equal(wide, 146);
    // The only complaint is about the thread, and none at all where threads are allowed.
    assert.deepEqual(
      page.wrong.filter(w => threads || !/worker/i.test(w)),
      [],
    );
    await page.evaluate(() => BirdUI.style('clean') && BirdUI.stop());
    assert.deepEqual(
      page.wrong.filter(w => threads || !/worker/i.test(w)),
      [],
    );
  }
});

test('the kit can be imported where there is no page', async () => {
  const { default: kit } = await import('bird-ui-kit');
  assert.equal(typeof kit.start, 'function');
});

test('shipped files: sizes as documented, no source maps, nothing from other servers', async () => {
  const about = await read('docs/performance.md'),
    [whole, zipped, module] = about
      .match(/about (\d+) KB, or (\d+) KB[\s\S]*?about (\d+) KB/)
      .slice(1)
      .map(Number),
    kit = await read('dist/bird-ui.js'),
    alone = await read('dist/bird-ui.module.js');
  const near = (bytes, kb) => assert.ok(Math.abs(bytes / 1000 / kb - 1) < 0.08, `${bytes} bytes, documented as ${kb} KB`);
  near(kit.length, whole);
  near(gzipSync(kit).length, zipped);
  near(gzipSync(alone).length, module);
  for (const folder of ['dist', 'docs', 'docs/site'])
    for (const name of await readdir(new URL(folder + '/', 'file://' + root.replace(/\\/g, '/')))) {
      assert.ok(!name.endsWith('.map'), name);
      if (/\.(js|css|html)$/.test(name)) assert.ok(!(await read(folder, name)).includes('sourceMappingURL'), name);
    }
  assert.match(kit, /Three\.js Authors/i);
});
