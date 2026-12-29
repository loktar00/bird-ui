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

// A picture of the nests alone, without the birds, which never stand quite still.
const nests = async page => {
  await page.waitForFunction(() => !BirdUI.jobs.length);
  await page.addStyleTag({ content: '.bird-canvas { visibility: hidden }' });
  await page.waitForTimeout(900);
  return page.screenshot({ clip: { x: 0, y: 240, width: 1000, height: 300 } });
};
test('nests stay when the browser loses its graphics memory, as phones do in the background', async () => {
  for (const style of ['nest', 'clean']) {
    const page = await open('/form.html', { html: form.replace('start()', `start({ style: '${style}' })`) }),
      before = await nests(page);
    const browser = await page.context().browser().newBrowserCDPSession();
    await browser.send('Browser.crashGpuProcess').catch(() => {});
    await page.waitForTimeout(2500);
    assert.ok(before.equals(await nests(page)), style + ' looks different');
    await page.waitForFunction(() => !BirdUI.stage.lost);
    await page.context().close();
  }
});

// Brave and others change what a page reads from a canvas, Tor Browser and LibreWolf return a blank one.
const guarded = kind => `(() => {
  const spoil = d => { for (let i = 0; i < d.length; i++) d[i] = ${kind === 'noise' ? 'd[i] ^ (Math.random() * 4)' : '255'}; return d; };
  for (const C of [globalThis.CanvasRenderingContext2D, globalThis.OffscreenCanvasRenderingContext2D]) if (C) {
    const read = C.prototype.getImageData;
    C.prototype.getImageData = function (...a) { const image = read.apply(this, a); spoil(image.data); return image; };
  }
  if (globalThis.HTMLCanvasElement) {
    HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
    HTMLCanvasElement.prototype.toBlob = done => done(null);
  }
  if (globalThis.OffscreenCanvas) OffscreenCanvas.prototype.convertToBlob = async () => new Blob([]);
  if (globalThis.WebGL2RenderingContext) WebGL2RenderingContext.prototype.readPixels = (...a) => spoil(a[6]);
})();`;
test('nests look the same where the browser protects canvases from being read', async () => {
  const shot = async before => {
    const page = await open('/form.html', { html: form, before }),
      picture = await nests(page);
    assert.ok(await page.evaluate(() => BirdUI.helpers.length > 0));
    assert.deepEqual(page.wrong, []);
    await page.context().close();
    return picture;
  };
  const plain = await shot();
  for (const kind of ['noise', 'blank']) {
    const guard = guarded(kind); // in the page and in the background threads
    const picture = await shot(
      `${guard} { const Plain = Blob; window.Blob = class extends Plain { constructor(parts, o) { super(/javascript/.test(o?.type) ? [${JSON.stringify(guard)}, ...parts] : parts, o); } }; }`,
    );
    assert.ok(plain.equals(picture), kind + ' got into the picture');
  }
});

// One finger on every kind of control of the page with all controls: where, what to read, and what it must say then.
const touchAll = async page => {
  const finger = await page.context().newCDPSession(page);
  await page.evaluate(() => {
    window.heard = [];
    for (const type of ['confirm', 'dismiss', 'play']) document.addEventListener(type, () => heard.push(type), true);
  });
  const checked = '.checked',
    value = '.value';
  for (const [selector, x, y, read, wanted, hold = 40] of [
    ['[aria-label="Notifications"]', 0.5, 0.5, checked, false],
    ['[aria-label="Noon"]', 0.5, 0.5, checked, true],
    ['[aria-label="Large nest"]', 0.5, 0.5, checked, true],
    ['[aria-label="Rating"]', 0.9, 0.5, value, '5'],
    ['[aria-label="Volume"]', 0.25, 0.5, value, v => +v > 14 && +v < 26],
    ['[value="cardinals"]', 0.5, 0.5, checked, true],
    ['.bird-step.is-more', 0.5, 0.5, null, () => page.evaluate(() => document.querySelector('[aria-label="Quantity"]').value === '6')],
    ['[aria-label="Like"]', 0.5, 0.5, checked, false],
    ['[value="day"]', 0.5, 0.5, checked, true],
    ['[data-birds="hold"]', 0.5, 0.5, null, 'confirm', 1900],
    ['[data-birds="card"]', 0.5, 0.6, null, 'dismiss'],
    ['[data-birds="music"]', 0.1, 0.5, null, 'play'],
  ]) {
    const element = page.locator(selector).first();
    await element.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(250);
    const b = await element.boundingBox();
    await finger.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: b.x + b.width * x, y: b.y + b.height * y }] });
    await page.waitForTimeout(hold);
    await finger.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(700);
    if (read) {
      const now = await element.evaluate((e, read) => e[read.slice(1)], read);
      assert.ok(typeof wanted === 'function' ? wanted(now) : now === wanted, `${selector} says ${now}`);
    } else if (typeof wanted === 'function') assert.ok(await wanted(), selector);
    else
      await page
        .waitForFunction(type => heard.includes(type), wanted, { timeout: 8000 })
        .catch(() => assert.fail(selector + ' did not answer'));
  }
  await page.locator('input[type=password]').tap();
  await page.keyboard.press('End');
  await page.keyboard.type('7');
  assert.equal(await page.locator('.bird-native-field').inputValue(), 'nest427');
};
test('on a phone: nothing scrolls sideways, little canvas memory, every control answers a finger', async () => {
  for (const [width, height, deviceScaleFactor] of [
    [390, 844, 3.5],
    [360, 800, 3],
  ])
    for (const name of ['index', 'controls']) {
      const page = await open(`/docs/${name}.html`, { viewport: { width, height }, deviceScaleFactor, isMobile: true, hasTouch: true });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name} scrolls sideways at ${width}`);
      assert.ok(await page.evaluate(() => BirdUI.stage.canvas.width <= innerWidth * 2.5 + 1));
      await page.evaluate(() => BirdUI.theme('crows'));
      await page.waitForTimeout(3500);
      await page.waitForFunction(() => !BirdUI.jobs.length);
      await page.waitForTimeout(1200);
      const spare = await page.evaluate(
        () =>
          BirdUI.controls
            .flatMap(c => Object.values(c.layers || {}))
            .filter(l => l.nest.slots[1 - l.nest.on].canvases.some(c => c.width && c.width !== 300)).length,
      );
      assert.equal(spare, 0, 'pictures of the last theme are still there');
      if (name === 'controls') await touchAll(page);
      assert.deepEqual(page.wrong, []);
      await page.context().close();
    }
});

test('size: smaller on phones, as wanted on request, and always 44 pixels for a finger', async () => {
  const widthOf = (page, id) => page.evaluate(id => document.getElementById(id).closest('.bird-ui').getBoundingClientRect().width, id),
    near = (a, b) => assert.ok(Math.abs(a - b) < 0.6, `${a} is not ${b}`);
  const desk = await open('/form.html', { html: form });
  await settled(desk);
  assert.equal(await desk.evaluate(() => BirdUI.size()), 1);
  near(await widthOf(desk, 'on'), 146);
  await desk.evaluate(() => BirdUI.size(0.7));
  await settled(desk);
  near(await widthOf(desk, 'on'), 146 * 0.7);
  // The birds stand inside the smaller control, seen in pixels of the page.
  assert.ok(
    await desk.evaluate(() => {
      const c = BirdUI.controls.find(c => c.el.id === 'on'),
        r = c.host.getBoundingClientRect(),
        k = BirdUI.size();
      return c.birds.length > 3 && c.birds.every(b => b.x * k > r.left + r.width / 2 && b.x * k < r.right + 4);
    }),
  );
  await desk.mouse.click(...(await middle(desk, '#on')).slice(0, 2));
  assert.equal(await desk.locator('#on').isChecked(), false);
  assert.deepEqual(desk.wrong, []);

  const page = await open('/docs/controls.html', { viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true });
  assert.equal(await page.evaluate(() => BirdUI.size()), 0.82);
  const missed = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll('.live input:not([type=number], :disabled), .live button:not(:disabled)')) {
      e.scrollIntoView({ block: 'center', behavior: 'instant' });
      const r = e.getBoundingClientRect(),
        x = e.dataset.birds === 'music' ? r.left + 30 * BirdUI.size() : r.left + r.width / 2, // the rest of it is the position in the song
        y = r.top + r.height / 2;
      if (!r.width) continue;
      for (const [dx, dy] of [
        [-21.5, 0],
        [21.5, 0],
        [0, -21.5],
        [0, 21.5],
      ]) {
        const hit = document.elementFromPoint(x + dx, y + dy);
        if (hit !== e && !e.contains(hit)) out.push([e.getAttribute('aria-label') || e.className, dx, dy]);
      }
    }
    return out;
  });
  assert.deepEqual(missed, []);

  // The menu of the website.
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  const menu = page.getByRole('button', { name: 'Menu' }),
    links = page.locator('#sections a');
  assert.equal(await links.first().isVisible(), false);
  await menu.tap();
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  assert.deepEqual(await links.allTextContents(), ['All controls', 'Start', 'Controls', 'Guides', 'GitHub']);
  for (const link of await links.all()) assert.ok((await link.boundingBox()).height >= 44);
  await page.keyboard.press('Escape');
  assert.equal(await links.first().isVisible(), false);
  await menu.tap();
  await links.nth(3).tap();
  await page.waitForURL(/index\.html#guides$/);
  assert.deepEqual(page.wrong, []);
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
