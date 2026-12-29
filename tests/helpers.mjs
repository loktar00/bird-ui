import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

export const root = fileURLToPath(new URL('..', import.meta.url));
export const read = (...parts) => readFile(join(root, ...parts), 'utf8').then(text => text.replace(/\r\n/g, '\n'));

// The code blocks of a Markdown file, exactly as printed.
export const blocksOf = markdown =>
  [...markdown.matchAll(/^```(\w+)([^\n]*)\n([\s\S]*?)\n```$/gm)].map(([, language, more, code]) => ({
    language,
    live: more.trim() === 'live',
    code,
  }));

const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.mp3': 'audio/mpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};
const extra = new Map(), // pages that only exist during a test
  policies = new Map(); // and their Content-Security-Policy
const server = createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  try {
    const body = extra.get(path) ?? (await readFile(join(root, path.includes('..') ? '' : path)));
    const type = TYPES[extname(path)] || 'text/html',
      range = /bytes=(\d+)-(\d*)/.exec(request.headers.range || '');
    if (range && Buffer.isBuffer(body)) {
      const from = +range[1],
        to = range[2] ? +range[2] : body.length - 1;
      response.writeHead(206, { 'content-type': type, 'content-range': `bytes ${from}-${to}/${body.length}`, 'accept-ranges': 'bytes' });
      return response.end(body.subarray(from, to + 1));
    }
    const policy = policies.get(path);
    response.writeHead(200, { 'content-type': `${type}; charset=utf-8`, ...(policy && { 'content-security-policy': policy }) }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});

let browser;
export async function start() {
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  // CHROMIUM is the path of a browser. Without it an installed Chrome is used.
  const args = process.env.CHROMIUM_ARGS ? process.env.CHROMIUM_ARGS.split(' ') : ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
  browser = await chromium.launch({
    args: [...args, '--autoplay-policy=no-user-gesture-required'],
    ...(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : { channel: 'chrome' }),
  });
}
export async function end() {
  await browser.close();
  server.close();
}
export const address = path => `http://127.0.0.1:${server.address().port}${path}`;

/* Opens a page and waits for the birds. page.said collects the console, page.wrong everything that must not happen:
   errors, warnings and requests to other servers. */
export async function open(path, { html, files = {}, birds = true, policy, before, ...context } = {}) {
  policies.set(path, policy);
  if (html !== undefined) extra.set(path, html);
  for (const name in files) extra.set(name, files[name]);
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, ...context })).newPage();
  page.setDefaultTimeout(30000);
  page.said = [];
  page.wrong = [];
  page.on('console', m => (m.type() === 'log' ? page.said.push(m.text()) : page.wrong.push(`${m.type()}: ${m.text()}`)));
  page.on('pageerror', error => page.wrong.push(String(error)));
  page.on('request', r => r.url().startsWith(address('/')) || /^(data|blob):/.test(r.url()) || page.wrong.push('request: ' + r.url()));
  await page.addInitScript(() => addEventListener('birds-ready', () => (window.birdsReady = true), true));
  if (before) await page.addInitScript(before);
  await page.goto(address(path));
  if (birds) await page.waitForFunction(() => window.birdsReady);
  return page;
}

// Waits until every bird stands on its place.
export async function settled(page) {
  await page.waitForTimeout(120); // the kit notices a new value in the next frame
  await page.waitForFunction(() =>
    BirdUI.controls.every(
      c => !c.visible || (c.birds.length === (c.spots?.length ?? 0) && c.birds.every(b => b.mode === 'perch' && !b.scare)),
    ),
  );
}
