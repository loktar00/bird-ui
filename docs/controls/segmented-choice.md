# Segmented choice

A few short choices next to each other. The flock gathers around the chosen word and leaves the word itself clear.

```html live
<div data-birds="segment" id="period" aria-label="Show by">
  <label><input type="radio" name="period" value="day"> Day</label>
  <label><input type="radio" name="period" value="week" checked> Week</label>
  <label><input type="radio" name="period" value="month"> Month</label>
</div>
```

```js live
document.getElementById('period').addEventListener('change', event => {
  console.log(event.target.value);
});
```

## Options

| Attribute | What it does |
| --- | --- |
| `data-part="110"` | The largest width of one choice in pixels. The default is 134. |
| `disabled` | Put it on every radio button inside. |

## Events

`input` and `change` come from the radio buttons and can be heard on the box around them.

## Keyboard

Tab goes to the chosen word, the arrow keys choose another.
