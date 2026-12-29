# Notification card

A card on a branch. Swipe it or click it, and the flock carries it off and flies in the next one.

```html live
<button id="news" data-birds="card">
  <span data-note><b>Garden club <time>now</time></b><small>The feeder is full again</small></span>
  <span data-note><b>Parcel <time>2 min</time></b><small>Left on the porch, under the eaves</small></span>
  <span data-note><b>Weather <time>8 min</time></b><small>A light breeze from the west</small></span>
</button>
```

```js live
document.getElementById('news').addEventListener('dismiss', event => {
  console.log('Card', event.detail.index, 'went', event.detail.direction);
});
```

## Options

| Attribute | What it does |
| --- | --- |
| `data-note` | One card. They are shown in turn and start again after the last. |
| `disabled` | The card stays. |

## Events

`dismiss` when a card leaves, with `detail.index` and `detail.direction` (`left` or `right`). `arrive` when the next one is there, with `detail.index`.

## Keyboard

Enter, Space, Delete or an arrow key sends it away. Its text is read with the button.
