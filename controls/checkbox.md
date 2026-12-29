# Checkbox

The birds land in the shape of a check mark and scatter when it is cleared.

```html live
<input type="checkbox" id="remember" data-birds>
<label for="remember">Remember me</label>
<p id="remember-answer">Not yet</p>
```

```js live
const remember = document.getElementById('remember');
remember.addEventListener('change', () => {
  document.getElementById('remember-answer').textContent = remember.checked ? 'Remembered' : 'Not yet';
});
```

## Options

| Attribute | What it does |
| --- | --- |
| `data-size="small"` | A smaller box, 84 instead of 92 pixels. Good for groups. |
| `checked`, `disabled`, `required` | As on any checkbox. |

## Events

`input` and `change`. Read `checked`.

## Keyboard

Space checks and clears it.
