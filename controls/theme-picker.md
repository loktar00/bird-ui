# Theme picker

A nest for each flock. The chosen flock takes over the whole page. The small switch below it changes between nests and the clean style.

```html live
<div data-birds="flocks" aria-label="Flock">
  <label><input type="radio" name="flock" value="songbirds" checked> Songbirds</label>
  <label><input type="radio" name="flock" value="goldfinches"> Goldfinches</label>
  <label><input type="radio" name="flock" value="bluejays"> Blue jays</label>
  <label><input type="radio" name="flock" value="cardinals"> Cardinals</label>
  <label><input type="radio" name="flock" value="snowbirds"> Snowbirds</label>
  <label><input type="radio" name="flock" value="crows"> Crows</label>
</div>
<div data-birds="styles" aria-label="Style">
  <label><input type="radio" name="style" value="nest" checked> Nests</label>
  <label><input type="radio" name="style" value="clean"> Clean</label>
</div>
```

```js live
document.documentElement.addEventListener('birdtheme', event => console.log(event.detail.theme));
document.documentElement.addEventListener('birdstyle', event => console.log(event.detail.style));
```

## Options

| Attribute | What it does |
| --- | --- |
| `value` | The name of a [theme](../themes.md) or a [style](../styles.md). Leave out the ones you do not want. |

There is nothing to connect: the pickers change the page themselves, and they follow when the theme is changed in another way.

## Events

`input` and `change` from the radio buttons. The page itself hears `birdtheme` and `birdstyle` on the `html` element.

## Keyboard

Tab goes to the chosen one, the arrow keys choose.
