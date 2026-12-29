# Getting started

1. Copy `dist/bird-ui.js` next to your page. It is one file with everything in it.
2. Add `data-birds` to an input.
3. Call `BirdUI.start()`.

This is a whole page. Save it, open it, and it works.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Birds</title>
<style>
  body { margin: 80px; font: 18px system-ui; background: var(--bird-page); color: var(--bird-ink) }
</style>

<input type="checkbox" id="hello" data-birds>
<label for="hello">Say hello</label>
<p id="answer">Quiet</p>

<script src="bird-ui.js"></script>
<script>
  BirdUI.start({ theme: 'cardinals' });

  const hello = document.getElementById('hello');
  hello.addEventListener('change', () => {
    document.getElementById('answer').textContent = hello.checked ? 'Hello' : 'Quiet';
  });
</script>
```

Every control stays the native element it was. Its value, its events, its label and its place in a form do not change.

## Options

| Option | Values | What it does |
| --- | --- | --- |
| `theme` | `'songbirds'`, `'goldfinches'`, `'bluejays'`, `'cardinals'`, `'snowbirds'`, `'crows'`, `'auto'` | The flock and its colors. See [themes](themes.md). |
| `style` | `'nest'`, `'clean'` | What the birds sit on. See [styles](styles.md). |
| `shy` | `true`, `false` | Whether birds keep away from the mouse. See [shy birds](shy-birds.md). |
| `size` | `'auto'`, or a number from `0.6` to `1.5` | How large the controls and birds are. `'auto'` is 0.82 on screens up to 480 pixels wide and 1 on all others. |
| `root` | an element | Only looks for controls inside this element. |

## Size

On phones the controls are a little smaller, so that more of them fit on the screen. Birds, containers and the space around them shrink together. Text keeps the size of your page, and a finger always has at least 44 pixels to hit. Choose a size of your own, at the start or later:

```js
BirdUI.size(0.9);
console.log(BirdUI.size()); // 0.9
```

`BirdUI.size('auto')` goes back to the size that fits the screen. Browsers without the CSS property `zoom`, such as Firefox before 126, always use 1.

## Controls that come later

If you add controls to the page after the start, tell the kit where they are.

```js
const label = document.createElement('label');
label.innerHTML = '<input type="checkbox" data-birds="toggle"> New';
document.body.append(label);
BirdUI.refresh(label);
```

## With a bundler

The module leaves three.js to your project, so that it is only loaded once.

```js
import BirdUI from 'bird-ui-kit';

BirdUI.start({ theme: 'songbirds' });
```
