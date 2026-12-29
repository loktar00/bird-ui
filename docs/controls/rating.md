# Rating

Five birds. Those that count are awake and look at you, the others are gray and asleep.

```html live
<input type="range" id="rating" min="0" max="5" step="1" value="3" data-birds="rating">
<label for="rating">Rating</label>
```

```js live
const rating = document.getElementById('rating');
rating.addEventListener('change', () => console.log(rating.value, 'of 5'));
```

## Options

| Attribute | What it does |
| --- | --- |
| `value` | From 0 to 5. The scale always has five steps. |
| `disabled` | Shows a rating that cannot be changed. |

## Events

`input` while it changes, `change` when it is released. Pressing the last bird that is awake lowers the rating by one.

## Keyboard

The arrow keys change it. It is a range input, so screen readers read the number.
