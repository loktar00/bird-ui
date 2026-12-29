# Themes

A theme is a flock and the colors that suit it. There are six: `songbirds`, `goldfinches`, `bluejays`, `cardinals`, `snowbirds` and `crows`. Cardinals and crows are dark themes.

```js
BirdUI.theme('crows');
console.log(BirdUI.theme()); // 'crows'
```

When the theme changes, one flock leaves and the other arrives. Every control keeps its value. `'light'` and `'dark'` stand for songbirds and crows, and `'auto'` follows the setting of the system.

## Let your page follow

The colors are CSS variables on the `html` element. Use them for the page around the controls and it changes along.

```css
body {
  background: var(--bird-page);
  color: var(--bird-ink);
}
a {
  color: var(--bird-accent);
}
```

| Variable | For |
| --- | --- |
| `--bird-page` | the background of the page |
| `--bird-ink` | text |
| `--bird-soft` | secondary text |
| `--bird-accent` | links and highlights |
| `--bird-hair` | thin lines |
| `--bird-focus` | focus outlines |

The `html` element also has `data-bird-theme` with the name of the theme, and it fires `birdtheme` when the theme changes.

```js
document.documentElement.addEventListener('birdtheme', event => {
  localStorage.setItem('flock', event.detail.theme);
});
```
