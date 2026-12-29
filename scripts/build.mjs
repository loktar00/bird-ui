// Builds dist/ (the kit) and docs/index.html and docs/controls.html with docs/site/ (the website). Uses only files on this disk.
import { build } from 'esbuild';
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPages } from './page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'),
  at = (...parts) => join(root, ...parts),
  { version } = JSON.parse(await readFile(at('package.json'), 'utf8'));

const shared = {
  bundle: true,
  target: 'es2022',
  loader: { '.css': 'text' },
  absWorkingDir: root,
  legalComments: 'inline',
  logLevel: 'warning',
  sourcemap: false,
};

// One ready file: three.js is inside and window.BirdUI is the kit.
await build({
  ...shared,
  stdin: { contents: "import kit from './src/index.js';\nglobalThis.BirdUI = kit;", resolveDir: root },
  outfile: at('dist/bird-ui.js'),
  format: 'iife',
  minify: true,
  banner: { js: `/*! Bird UI ${version} | (c) Loktar | MIT License | includes three.js, (c) three.js authors, MIT License */` },
});

// For projects with a bundler: three.js stays a peer dependency.
await build({
  ...shared,
  entryPoints: [at('src/index.js')],
  outfile: at('dist/bird-ui.module.js'),
  format: 'esm',
  external: ['three'],
  banner: { js: `/*! Bird UI ${version} | (c) Loktar | MIT License */` },
});

await mkdir(at('docs/site'), { recursive: true });
for (const [name, html] of Object.entries(await renderPages(root, version))) await writeFile(at('docs', name), html);
await writeFile(at('docs/.nojekyll'), '');
await copyFile(at('dist/bird-ui.js'), at('docs/site/bird-ui.js'));
for (const name of ['site.css', 'site.js', 'perf.js']) await copyFile(at('website', name), at('docs/site', name));
for (const name of await readdir(at('website/assets')))
  await copyFile(at('website/assets', name), at('docs', name === 'song.mp3' ? '' : 'site', name));
console.log('Built dist/ and docs/');
