// The website only. The kit itself is bird-ui.js.
const byId = id => document.getElementById(id),
  root = document.documentElement;

// What the visitor chose last time. A private window may refuse to keep it.
const memory = {
  read() {
    try {
      return JSON.parse(localStorage.getItem('bird-ui')) || {};
    } catch {
      return {};
    }
  },
  keep() {
    const colors = [...root.style].filter(name => name.startsWith('--bird-')).map(name => `${name}:${root.style.getPropertyValue(name)}`);
    try {
      localStorage.setItem('bird-ui', JSON.stringify({ theme: BirdUI.theme(), style: BirdUI.style(), colors: colors.join(';') }));
    } catch {}
  },
};

// The bar at the top and the controls in the page show the same choice.
const showChoice = () => {
  for (const input of byId('bar-themes').querySelectorAll('input')) input.checked = input.value === BirdUI.theme();
  for (const input of byId('bar-styles').querySelectorAll('input')) input.checked = input.value === BirdUI.style();
};
for (const change of ['birdtheme', 'birdstyle'])
  root.addEventListener(change, () => {
    showChoice();
    memory.keep();
  });
byId('bar-themes').addEventListener('change', e => BirdUI.theme(e.target.value));
byId('bar-styles').addEventListener('change', e => BirdUI.style(e.target.value));

const { theme = 'songbirds', style = 'nest' } = memory.read();
BirdUI.start({ theme, style });
showChoice();

// On small screens the links open from a button.
{
  const button = document.querySelector('.menu'),
    open = on => button.setAttribute('aria-expanded', on);
  button.addEventListener('click', () => open(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => e.target.closest('.menu') || open(false));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || button.getAttribute('aria-expanded') !== 'true') return;
    open(false);
    button.focus();
  });
}

byId('throw')?.addEventListener('click', () => byId('title').dispatchEvent(new Event('throwseed')));

for (const button of document.querySelectorAll('.copy'))
  button.addEventListener('click', async () => {
    const text = button.parentNode.querySelector('code').textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Pages without https may not use the clipboard directly.
      const box = Object.assign(document.createElement('textarea'), { value: text });
      box.style.cssText = 'position:fixed;opacity:0';
      document.body.append(box);
      box.select();
      document.execCommand('copy');
      box.remove();
    }
    button.textContent = 'Copied';
    setTimeout(() => (button.textContent = 'Copy'), 1600);
  });

// Marks the section that is being read in the list of contents.
{
  const links = new Map([...document.querySelectorAll('aside li a')].map(a => [a.hash.slice(1), a]));
  const seen = new IntersectionObserver(
    entries => {
      for (const e of entries)
        if (e.isIntersecting)
          for (const [id, a] of links) id === e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    },
    { rootMargin: '-25% 0px -65% 0px' },
  );
  for (const id of links.keys()) seen.observe(byId(id));
}

// ?perf=1 shows what a frame costs on this machine.
if (new URLSearchParams(location.search).get('perf') === '1')
  document.body.append(Object.assign(document.createElement('script'), { src: 'site/perf.js' }));
