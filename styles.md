# Styles

The style is what the birds sit on. `nest` is woven from twigs, with branches for the long controls. `clean` is a plain drawn shape.

```js
BirdUI.style('clean');
console.log(BirdUI.style()); // 'clean'
```

The birds stay where they are when the style changes, and every value stays too. The `html` element has `data-bird-style` with the name of the style, and it fires `birdstyle` when the style changes.

Both styles work with every [theme](themes.md). The clean style shows the state of a control even without a single bird, which makes it the better choice for dense forms.
