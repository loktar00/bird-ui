// Turns the Markdown files in docs/ into the sections of the website.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Marked } from 'marked';

const REPOSITORY = 'https://github.com/loktar00/bird-ui',
  WEBSITE = 'https://loktar00.github.io/bird-ui/';
export const CONTROLS = [
  'toggle',
  'checkbox',
  'radio',
  'slider',
  'segmented-choice',
  'hold-button',
  'password',
  'stepper',
  'rating',
  'like',
  'loading',
  'music-player',
  'notification-card',
  'theme-picker',
];
export const GUIDES = ['themes', 'styles', 'shy-birds', 'seed-title', 'accessibility', 'performance', 'react', 'vue', 'removing'];

// The examples on the page have ids of their own, such as "password".
const idOf = name => (CONTROLS.includes(name) ? 'control-' + name : name);
const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// A few colors are enough. The text of the code stays exactly as it is.
function paint(code, language) {
  const rules = {
    html: /(?<note><!--[\s\S]*?-->)|(?<tag><\/?[a-z][\w-]*|\/?>)|(?<name>\s[a-z][\w-]*(?==))|(?<text>"[^"]*")/g,
    js: /(?<note>\/\/[^\n]*)|(?<text>'[^'\n]*'|`[^`]*`|"[^"\n]*")|(?<tag>\b(?:const|let|import|export|from|function|return|new|if|else|default|true|false|null|async|await)\b)/g,
    css: /(?<note>\/\*[\s\S]*?\*\/)|(?<name>--[\w-]+)|(?<tag>[.#]?[a-z][\w-]*(?=\s*\{))/g,
  };
  const rule = { html: rules.html, vue: rules.html, js: rules.js, jsx: rules.js, css: rules.css }[language];
  if (!rule) return escape(code);
  let out = '',
    last = 0;
  for (const m of code.matchAll(rule)) {
    const kind = Object.keys(m.groups).find(k => m.groups[k] !== undefined);
    out += escape(code.slice(last, m.index)) + `<span class="c-${kind}">${escape(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + escape(code.slice(last));
}
const codeBlock = (text, language) =>
  `<div class="code" style="--lines:${text.split('\n').length}"><button class="copy" type="button">Copy</button><pre tabindex="0"><code data-language="${language}">${paint(text, language)}</code></pre></div>`;

function section(name, source, folder) {
  let live = '',
    script = '';
  const title = source.match(/^# (.+)$/m)[1];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        return depth === 1 ? `<h3>${text}</h3>\n` : `<h4>${text}</h4>\n`;
      },
      // A block marked "live" is shown as code and also put into the page as it is.
      code({ text, lang = '' }) {
        const [language, mark] = lang.split(' ');
        if (mark === 'live' && language === 'html') live = text;
        if (mark === 'live' && language === 'js') script = text;
        return (mark === 'live' && language === 'html' ? '<!--live-->' : '') + codeBlock(text, language);
      },
      table(token) {
        const row = (cells, tag) => `<tr>${cells.map(c => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>`;
        return `<div class="table"><table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map(r => row(r, 'td')).join('')}</tbody></table></div>\n`;
      },
      image: ({ href, text }) => `<img src="${href}" alt="${escape(text)}" width="1740" height="720" loading="lazy">`,
      // Links between the Markdown files become links within the page.
      link({ href, tokens }) {
        const inside = href.match(/([\w-]+)\.md$/);
        return `<a href="${inside ? '#' + idOf(inside[1]) : href}">${this.parser.parseInline(tokens)}</a>`;
      },
    },
  });
  const html = marked.parse(source).replace('<!--live-->', () => `<div class="stage">${live}</div>`);
  return {
    title,
    script,
    html: `<section class="doc ${folder}" id="${idOf(name)}" data-file="${folder === 'control' ? 'controls/' : ''}${name}">\n${html}</section>\n`,
  };
}

// Both pages share the head, the bar and the foot.
export async function renderPages(root, version) {
  const read = (...parts) => readFile(join(root, ...parts), 'utf8').then(t => t.replace(/\r\n/g, '\n'));
  const load = (names, folder) =>
    Promise.all(
      names.map(async name => ({
        name,
        ...section(name, await read('docs', ...(folder === 'control' ? ['controls'] : []), name + '.md'), folder),
      })),
    );
  const [start] = await load(['getting-started'], 'guide'),
    controls = await load(CONTROLS, 'control'),
    guides = await load(GUIDES, 'guide');
  const links = list => list.map(s => `<li><a href="#${idOf(s.name)}">${s.title}</a></li>`).join('');
  const parts = {
    version,
    repository: REPOSITORY,
    website: WEBSITE,
    start: start.html,
    controls: controls.map(s => s.html).join('\n'),
    guides: guides.map(s => s.html).join('\n'),
    scripts: [start, ...controls, ...guides]
      .filter(s => s.script)
      .map(s => `{\n${s.script}\n}`)
      .join('\n'),
    controlLinks: links(controls),
    guideLinks: links(guides),
  };
  const page = async (file, more) => {
    const all = { ...parts, ...more },
      fill = text => text.replace(/\{\{(\w+)\}\}/g, (_, key) => all[key]);
    for (const name of ['head', 'bar', 'foot']) all[name] = fill(await read('website/parts', name + '.html'));
    return fill(await read('website', file));
  };
  return {
    'index.html': await page('page.html', {
      home: '',
      here: '',
      address: WEBSITE,
      title: 'Bird UI: form controls operated by birds',
      description: 'Bird UI is a small open-source kit of native form controls operated by flocks of tiny 3D birds.',
    }),
    'controls.html': await page('controls.html', {
      home: 'index.html',
      here: ' aria-current="page"',
      address: WEBSITE + 'controls.html',
      title: 'All controls: Bird UI',
      description: 'Every control of Bird UI on one page, live.',
    }),
  };
}
