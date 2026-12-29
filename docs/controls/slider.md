# Slider

Birds line up on the filled part of the branch behind a small seed cup, which is the handle. The number above it follows.

```html live
<input type="range" id="volume" min="0" max="100" value="62" data-birds>
<label for="volume">Volume</label>
```

```js live
const volume = document.getElementById('volume');
volume.addEventListener('input', () => console.log('moving', volume.value));
volume.addEventListener('change', () => console.log('released', volume.value));
```

## Options

| Attribute | What it does |
| --- | --- |
| `min`, `max`, `step`, `value` | As on any range input. |
| `disabled` | The birds sleep and the handle stays where it is. |

The slider is as wide as the element around it, at least 220 pixels.

## Events

`input` while it moves, `change` once when it is released.

## Keyboard

Arrow keys move it by one step, Page Up and Page Down by a larger one, Home and End go to the ends.
