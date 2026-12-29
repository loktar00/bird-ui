# Loading

Progress as a birdbath. It fills with water, and more birds come to drink and bathe the fuller it gets. At 100 the fountain springs up and they leave.

```html live
<progress id="loading" max="100" value="0" data-birds></progress>
<label for="loading">Loading</label>
```

```js live
const loading = document.getElementById('loading');
loading.addEventListener('complete', () => console.log('Done'));

setInterval(() => {
  loading.value = loading.value >= 100 ? 0 : loading.value + 5;
}, 700);
```

## Options

| Attribute | What it does |
| --- | --- |
| `value`, `max` | As on any progress element. Set `value` from a script. |

A button works too: `<button data-birds="loading" value="0"></button>`. Its value goes from 0 to 100 and it can be pressed, for example to pause.

## Events

`complete` when it reaches the end.

## Keyboard

Nothing to press. Screen readers read the progress.
