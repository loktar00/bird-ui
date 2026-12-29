# Stepper

One bird for each unit, on a ring around the number.

```html live
<input type="number" id="quantity" min="0" max="12" value="5" data-birds>
<label for="quantity">Quantity</label>
```

```js live
const quantity = document.getElementById('quantity');
quantity.addEventListener('change', () => console.log(quantity.value));
```

## Options

| Attribute | What it does |
| --- | --- |
| `min`, `max`, `step`, `value` | As on any number field. Without `max` it is 12. The ring has room for 24 birds. |
| `disabled` | The buttons and the number are locked. |

## Events

`input` and `change`, also from the two round buttons.

## Keyboard

Arrow up and arrow down change the number, or type one.
