# Hold button

For things that should not happen by accident. While it is held, birds land along it from left to right. When it is full they carry the button away, and a moment later it comes back.

```html live
<button id="delete" data-birds="hold">Hold to delete</button>
<p id="delete-answer">Nothing deleted</p>
```

```js live
document.getElementById('delete').addEventListener('confirm', () => {
  document.getElementById('delete-answer').textContent = 'Deleted';
});
```

## Options

| Attribute | What it does |
| --- | --- |
| `data-width="300"` | The width in pixels. The default is 256. |
| `disabled` | Holding does nothing. |

## Events

`confirm` when it was held to the end, after 1.4 seconds. Letting go early fires nothing. Use `confirm` instead of `click`.

## Keyboard

Hold Space or Enter.
