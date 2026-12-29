# Radio buttons

One bird sits in the chosen nest. Choose another nest and the same bird flies over.

```html live
<div class="row" role="radiogroup" aria-label="Nest size">
  <div>
    <input type="radio" name="size" id="small" value="small" data-birds>
    <label for="small">Small</label>
  </div>
  <div>
    <input type="radio" name="size" id="medium" value="medium" data-birds checked>
    <label for="medium">Medium</label>
  </div>
  <div>
    <input type="radio" name="size" id="large" value="large" data-birds>
    <label for="large">Large</label>
  </div>
</div>
```

```js live
for (const radio of document.querySelectorAll('[name=size]')) {
  radio.addEventListener('change', () => console.log(radio.value));
}
```

## Options

| Attribute | What it does |
| --- | --- |
| `name` | Radio buttons with the same name in the same form share one bird. |
| `checked`, `disabled` | As on any radio button. |

## Events

`input` and `change` on the radio button that was chosen.

## Keyboard

Tab goes to the group, the arrow keys choose.
