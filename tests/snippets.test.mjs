// Runs every code block of the documentation, exactly as printed.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { build } from 'esbuild';
import { compileScript, parse } from 'vue/compiler-sfc';
import { CONTROLS, GUIDES } from '../scripts/page.mjs';
import { address, blocksOf, end, open, read, root, settled, start } from './helpers.mjs';

before(start);
after(end);

const shell = (html, js = '', begin = 'BirdUI.start();') =>
  `<!doctype html><html lang="en"><meta charset="utf-8"><title>Test</title>${html}\n<script src="/dist/bird-ui.js"></script>\n<script>${begin}</script>\n<script>${js}</script>`;
const center = async (page, selector) => {
  const box = await page.locator(selector).boundingBox();
  return [box.x + box.width / 2, box.y + box.height / 2, box];
};
const text = (page, selector) => page.locator(selector).textContent();
const said = (page, line) =>
  page.waitForFunction(() => true).then(() => assert.ok(page.said.includes(line), `expected "${line}" in ${JSON.stringify(page.said)}`));

// What a visitor does with each control, and what has to come out of it.
const uses = {
  async toggle(page) {
    await page.click('label');
    await said(page, 'Off');
    await page.focus('#notifications');
    await page.keyboard.press('Space');
    await said(page, 'On');
    assert.equal(await page.getByRole('switch').count(), 1);
  },
  async checkbox(page) {
    await page.click('#remember');
    assert.equal(await text(page, '#remember-answer'), 'Remembered');
    await page.keyboard.press('Space');
    assert.equal(await text(page, '#remember-answer'), 'Not yet');
  },
  async radio(page) {
    await page.click('#large');
    await said(page, 'large');
    await page.keyboard.press('ArrowLeft');
    await said(page, 'medium');
    await settled(page);
    assert.deepEqual(await page.evaluate(() => BirdUI.controls.map(c => c.birds.length)), [0, 1, 0]);
  },
  async slider(page) {
    const [, y, box] = await center(page, '#volume');
    await page.mouse.move(box.x + box.width * 0.6, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.5, y, { steps: 5 });
    await page.mouse.up();
    await said(page, 'moving 50');
    assert.equal(page.said.filter(line => line === 'released 50').length, 1);
    await page.keyboard.press('ArrowRight');
    await said(page, 'released 51');
    await page.keyboard.press('End');
    await said(page, 'released 100');
  },
  async 'segmented-choice'(page) {
    await page.getByText('Month').click({ force: true });
    await said(page, 'month');
    await page.keyboard.press('ArrowLeft');
    await said(page, 'week');
  },
  async 'hold-button'(page) {
    const [x, y] = await center(page, '#delete');
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.waitForTimeout(500);
    await page.mouse.up();
    await page.waitForTimeout(700);
    assert.equal(await text(page, '#delete-answer'), 'Nothing deleted');
    await page.focus('#delete');
    await page.keyboard.down('Enter');
    await page.waitForFunction(() => document.getElementById('delete-answer').textContent === 'Deleted');
    await page.keyboard.up('Enter');
  },
  async password(page) {
    await page.click('#password');
    await page.keyboard.type('Owl42');
    await said(page, '5 characters');
    await settled(page);
    assert.equal(await page.evaluate(() => BirdUI.controls[0].birds.length), 5);
    await page.getByRole('button', { name: 'Show password' }).click();
    assert.equal(await page.getAttribute('#password', 'type'), 'text');
  },
  async stepper(page) {
    await page.getByRole('button', { name: 'One more' }).click();
    await said(page, '6');
    await page.focus('#quantity');
    await page.keyboard.press('ArrowDown');
    assert.equal(await page.inputValue('#quantity'), '5');
  },
  async rating(page) {
    const [, y, box] = await center(page, '#rating');
    await page.mouse.click(box.x + box.width * 0.9, y);
    await said(page, '5 of 5');
    await page.keyboard.press('ArrowLeft');
    await said(page, '4 of 5');
  },
  async like(page) {
    await page.click('#like');
    await said(page, 'Liked');
    await page.getByText('129').waitFor();
  },
  async loading(page) {
    await page.evaluate(() => (document.getElementById('loading').value = 95));
    await page.waitForFunction(() => document.getElementById('loading').value === 100);
    await page.waitForFunction(() => BirdUI.controls[0].done);
    await said(page, 'Done');
  },
  async 'music-player'(page) {
    await page.waitForFunction(() => BirdUI.controls[0].duration > 5);
    await page.getByRole('button', { name: 'Play Come On Down' }).click({ position: { x: 30, y: 46 } });
    await said(page, 'Playing');
    await page.waitForFunction(() => BirdUI.controls[0].now > 0.5);
    await page.getByRole('slider', { name: 'Position in Come On Down' }).press('PageUp');
    assert.ok(
      page.said.some(line => /^Now at \d+(\.\d+)? seconds$/.test(line)),
      page.said.join(),
    );
    await page.getByRole('button', { name: 'Pause Come On Down' }).click({ position: { x: 30, y: 46 } });
  },
  async 'notification-card'(page) {
    await page.focus('#news');
    await page.keyboard.press('ArrowLeft');
    await said(page, 'Card 0 went left');
    await page.waitForFunction(() => document.getElementById('news').getAttribute('aria-label').includes('Parcel'));
  },
  async 'theme-picker'(page) {
    await page.locator('[value=bluejays]').check({ force: true });
    await said(page, 'bluejays');
    await page.locator('[value=clean]').check({ force: true });
    await said(page, 'clean');
    assert.deepEqual(await page.evaluate(() => [BirdUI.theme(), BirdUI.style()]), ['bluejays', 'clean']);
  },
};

for (const name of CONTROLS)
  test(`controls/${name}.md`, async () => {
    const blocks = blocksOf(await read('docs/controls', name + '.md')),
      [html, js] = [blocks.find(b => b.language === 'html'), blocks.find(b => b.language === 'js')];
    assert.equal(blocks.length, 2);
    const page = await open(`/docs/test-${name}.html`, { html: shell(html.code, js.code) });
    await settled(page);
    await uses[name](page);
    assert.deepEqual(page.wrong, []);
    await page.context().close();
  });

const bundle = (contents, more = {}) =>
  build({
    stdin: { contents, resolveDir: root, loader: 'jsx' },
    bundle: true,
    write: false,
    format: 'iife',
    jsx: 'automatic',
    define: {
      'process.env.NODE_ENV': '"production"',
      __VUE_OPTIONS_API__: 'true',
      __VUE_PROD_DEVTOOLS__: 'false',
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
    },
    ...more,
  }).then(r => r.outputFiles[0].text);
// Files that only exist in the documentation.
const virtual = files => ({
  name: 'printed',
  setup(b) {
    b.onResolve({ filter: /^\.\/\w+\.(jsx|vue)$/ }, a => ({ path: a.path, namespace: 'printed' }));
    b.onLoad({ filter: /.*/, namespace: 'printed' }, a => ({ contents: files[a.path], loader: 'jsx', resolveDir: root }));
  },
});

const guides = {
  async 'getting-started'([whole, size, later, module]) {
    const page = await open('/dist/hello.html', { html: whole.code });
    await page.click('label');
    assert.equal(await text(page, '#answer'), 'Hello');
    assert.equal(await page.evaluate(() => BirdUI.theme()), 'cardinals');
    await page.evaluate(code => new Function(code)(), size.code);
    await said(page, '0.9');
    await page.evaluate(code => new Function(code)(), later.code);
    assert.equal(await page.evaluate(() => BirdUI.controls.length), 2);
    await settled(page);
    assert.deepEqual(page.wrong, []);
    const second = await open('/module.html', {
      html: `<!doctype html><title>x</title><input type="checkbox" data-birds checked aria-label="x"><script src="/module.js"></script>`,
      files: { '/module.js': await bundle(module.code) },
    });
    assert.equal(await second.locator('canvas.bird-canvas').count(), 1);
    assert.deepEqual(second.wrong, []);
  },
  async themes([js, css, listen]) {
    const page = await open('/themes.html', {
      html: shell(
        `<style>${css.code}</style><a href="#">x</a><input type="checkbox" data-birds checked aria-label="x">`,
        `${listen.code}\n${js.code}`,
      ),
    });
    await said(page, 'crows');
    assert.equal(await page.evaluate(() => localStorage.getItem('flock')), 'crows');
    assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(27, 30, 38)');
    assert.deepEqual(page.wrong, []);
  },
  async styles([js]) {
    const page = await open('/styles.html', { html: shell('<input type="checkbox" data-birds checked aria-label="x">', js.code) });
    await said(page, 'clean');
    assert.equal(await page.getAttribute('html', 'data-bird-style'), 'clean');
    assert.deepEqual(page.wrong, []);
  },
  async 'shy-birds'([js, html]) {
    const page = await open('/shy.html', { html: shell(html.code, '', js.code) });
    assert.equal(await page.evaluate(() => BirdUI.shy()), true);
    await page.locator('input').check({ force: true });
    await settled(page);
    const [x, y] = await center(page, '.bird-ui');
    await page.mouse.move(x - 40, y, { steps: 4 });
    await page.mouse.move(x + 20, y, { steps: 10 });
    await page.waitForTimeout(150);
    assert.equal(await page.evaluate(() => BirdUI.flock.birds.filter(b => b.scare).length), 0);
    assert.deepEqual(page.wrong, []);
  },
  async 'seed-title'([html, js]) {
    const page = await open('/title.html', { html: shell(html.code) });
    assert.equal(await page.getByRole('heading', { name: 'Good morning' }).count(), 1);
    await page.waitForFunction(() => BirdUI.controls[0].phase === 'spelled');
    await settled(page);
    await page.evaluate(code => new Function(code)(), js.code);
    assert.ok((await page.evaluate(() => BirdUI.controls[0].grains.length)) > 500);
    assert.deepEqual(page.wrong, []);
  },
  async accessibility() {},
  async performance([policy]) {
    const page = await open('/policy.html', {
      html: '<!doctype html><title>x</title><input type="checkbox" data-birds checked aria-label="x"><script src="/dist/bird-ui.js"></script><script src="/start.js"></script>',
      files: { '/start.js': 'BirdUI.start();' },
      policy: policy.code.replace('Content-Security-Policy: ', ''),
    });
    await settled(page);
    assert.ok((await page.evaluate(() => BirdUI.helpers.length)) > 0);
    assert.deepEqual(page.wrong, []);
  },
  async react([wrapper, settings]) {
    const contents = `import { createRoot } from 'react-dom/client'; import { StrictMode, useState } from 'react'; import { Settings } from './Settings.jsx';
      function App() { const [shown, show] = useState(true); return <StrictMode><button id="hide" onClick={() => show(!shown)}>x</button>{shown && <Settings />}</StrictMode>; }
      createRoot(document.getElementById('app')).render(<App />);`;
    await framework(await bundle(contents, { plugins: [virtual({ './Birds.jsx': wrapper.code, './Settings.jsx': settings.code })] }));
  },
  async vue([component]) {
    const { descriptor, errors } = parse(component.code);
    assert.deepEqual(errors, []);
    const compiled = compileScript(descriptor, { id: 'x', inlineTemplate: true }).content;
    const contents = `import { createApp, h, ref } from 'vue'; import Settings from './Settings.vue';
      createApp({ setup() { const shown = ref(true); return () => [h('button', { id: 'hide', onClick: () => (shown.value = !shown.value) }, 'x'), shown.value ? h(Settings) : null]; } }).mount('#app');`;
    await framework(await bundle(contents, { plugins: [virtual({ './Settings.vue': compiled })] }), async page => {
      await page.focus('#remove');
      await page.keyboard.down('Space');
      await page.getByText('Deleted', { exact: true }).waitFor();
      await page.keyboard.up('Space');
    });
  },
  async removing([js]) {
    const html =
      '<label id="a"><input type="checkbox" class="mine" data-birds="toggle"> A</label><input type="range" id="b" value="30" data-birds><div data-birds="segment"><label><input type="radio" name="n" value="1" checked> One</label><label><input type="radio" name="n" value="2"> Two</label></div><button id="d" data-birds="hold">Hold</button>';
    const page = await open('/removing.html', { html: shell(`<main>${html}</main>`) });
    const plain = await (
      await open('/plain.html', { html: shell(`<main>${html}</main>`, '', ''), birds: false })
    )
      .locator('main')
      .innerHTML();
    await settled(page);
    await page.click('.mine');
    await page.evaluate(code => new Function(code)(), js.code);
    assert.equal(await page.locator('main').innerHTML(), plain);
    assert.equal(await page.locator('canvas').count(), 0);
    assert.equal(await page.isChecked('.mine'), true);
    // The plain slider works again by itself.
    const [, y, box] = await center(page, '#b');
    await page.mouse.click(box.x + box.width * 0.9, y);
    assert.ok(+(await page.inputValue('#b')) > 80);
    await page.evaluate(() => BirdUI.start());
    await page.waitForFunction(() => BirdUI.controls.length === 4 && BirdUI.stage?.ready);
    await settled(page);
    assert.deepEqual(page.wrong, []);
  },
};
async function framework(script, more) {
  const page = await open('/app.html', {
    html: '<!doctype html><title>x</title><div id="app"></div><script src="/app.js"></script>',
    files: { '/app.js': script },
  });
  await page.click('label[for=sound]');
  await page.getByText('Sound is off').waitFor();
  const [, y, box] = await center(page, '#level');
  await page.mouse.move(box.x + box.width * 0.4, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.5, y, { steps: 4 });
  await page.mouse.up();
  await page.getByText('Volume 50').waitFor();
  assert.equal(await page.inputValue('#level'), '50');
  await more?.(page);
  await page.click('#hide');
  await page.waitForTimeout(400);
  assert.equal(await page.locator('.bird-ui').count(), 0);
  await page.click('#hide');
  await page.locator('.bird-ui').first().waitFor();
  assert.deepEqual(page.wrong, []);
}
for (const name of ['getting-started', ...GUIDES])
  test(`${name}.md`, async () => {
    await guides[name](blocksOf(await read('docs', name + '.md')));
  });

test('a shared link shows a title, a description and a picture', async () => {
  const site = 'https://loktar00.github.io/bird-ui/',
    picture = await readFile(join(root, 'docs/site/preview.jpg')),
    titles = new Set();
  for (const [file, address] of [
    ['index.html', site],
    ['controls.html', site + 'controls.html'],
  ]) {
    const html = await read('docs', file),
      tag = name => html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]+)">`))?.[1];
    assert.ok(html.includes(`<link rel="canonical" href="${address}">`));
    assert.equal(tag('og:url'), address);
    assert.equal(tag('og:type'), 'website');
    assert.equal(tag('twitter:card'), 'summary_large_image');
    for (const name of ['og:site_name', 'og:description', 'og:image:alt', 'twitter:title', 'twitter:description'])
      assert.ok(tag(name), name);
    for (const name of ['og:image', 'twitter:image']) assert.equal(tag(name), site + 'site/preview.jpg');
    assert.deepEqual([tag('og:image:width'), tag('og:image:height')], ['1200', '630']);
    titles.add(tag('og:title'));
  }
  assert.equal(titles.size, 2);
  // A JPEG keeps its height and width behind the marker that starts the frame.
  const frame = picture.findIndex((b, i) => b === 0xff && [0xc0, 0xc2].includes(picture[i + 1]));
  assert.deepEqual([picture.readUInt16BE(frame + 7), picture.readUInt16BE(frame + 5)], [1200, 630]);
  assert.ok(picture.length < 1e6);
});
test('the website shows the same code as the Markdown files', async () => {
  const page = await open('/docs/index.html');
  const shown = await page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll('.doc')].map(s => [s.dataset.file, [...s.querySelectorAll('pre code')].map(c => c.textContent)]),
    ),
  );
  for (const name of [...CONTROLS.map(n => 'controls/' + n), 'getting-started', ...GUIDES])
    assert.deepEqual(
      shown[name],
      blocksOf(await read('docs', name + '.md')).map(b => b.code),
      name,
    );
  for (const href of await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.hash.slice(1))))
    assert.equal(await page.locator('#' + href).count(), 1, href);
  assert.ok(address('/').startsWith('http'));
  assert.deepEqual(page.wrong, []);
});

test('the examples and the README are the code from the documentation', async () => {
  const printed = async file => blocksOf(await read(file)).map(b => b.code + '\n');
  const [page] = await printed('docs/getting-started.md');
  assert.equal(await read('examples/plain.html'), page.replace('src="bird-ui.js"', 'src="../dist/bird-ui.js"'));
  assert.deepEqual([await read('examples/react/Birds.jsx'), await read('examples/react/Settings.jsx')], await printed('docs/react.md'));
  assert.deepEqual([await read('examples/vue/Settings.vue')], await printed('docs/vue.md'));

  const [html, js] = await printed('README.md');
  const plain = await open('/dist/readme.html', { html: `<!doctype html><title>x</title>${html}` });
  await plain.click('label');
  assert.equal(await plain.isChecked('#hello'), true);
  const example = await open('/examples/plain.html');
  await example.click('label');
  assert.equal(await text(example, '#answer'), 'Hello');
  const module = await open('/readme-module.html', {
    html: '<!doctype html><title>x</title><input type="checkbox" data-birds aria-label="x"><script src="/readme.js"></script>',
    files: { '/readme.js': await bundle(js) },
  });
  assert.deepEqual([...plain.wrong, ...example.wrong, ...module.wrong], []);
});

test('the page with all controls: every control is live, named and linked, and the choice of the visitor is shared', async () => {
  const page = await open('/docs/controls.html', { viewport: { width: 1920, height: 1080 } });
  const cells = await page.evaluate(() =>
    [...document.querySelectorAll('.cell')].map(c => [c.querySelector('a').getAttribute('href'), c.querySelector('.bird-ui') !== null]),
  );
  assert.deepEqual(cells.map(c => c[0]).sort(), CONTROLS.map(n => 'index.html#control-' + n).sort());
  assert.ok(cells.every(c => c[1]));
  assert.equal(
    await page.evaluate(
      () =>
        [...document.querySelectorAll('.live input:not([type=radio]), .live button:not([tabindex="-1"]), .live progress')].filter(
          e => !e.getAttribute('aria-label') && !e.textContent.trim(),
        ).length,
    ),
    0,
  );
  await settled(page);
  assert.ok((await page.evaluate(() => document.documentElement.scrollHeight)) <= 2 * 1080);

  // The song is there, and it plays right away.
  await page.waitForFunction(() => BirdUI.controls.some(c => c.duration > 80 && c.heard));
  await page.getByRole('button', { name: 'Play Come On Down' }).click({ position: { x: 30, y: 46 } });
  await page.waitForFunction(() => BirdUI.controls.some(c => c.now > 0.1), null, { timeout: 1500 });

  await page.click('#bar-themes label:nth-of-type(6)');
  await page.click('#bar-styles label:nth-of-type(2)');
  assert.deepEqual(page.wrong, []);
  await page.goto(address('/docs/index.html'));
  await page.waitForFunction(() => window.birdsReady);
  assert.deepEqual(await page.evaluate(() => [BirdUI.theme(), BirdUI.style()]), ['crows', 'clean']);

  const phone = await open('/docs/controls.html', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  assert.equal(await phone.evaluate(() => Math.max(document.documentElement.scrollWidth, innerWidth)), 390);
  assert.deepEqual(phone.wrong, []);
});
