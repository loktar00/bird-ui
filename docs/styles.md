# Styles

The style is what the birds sit on. `nest` is woven from twigs, with branches for the long controls. `clean` is glazed ceramic in the colors of the theme: shallow dishes with a raised lip, slim grooves for the long controls, and loose tiles for the parts that move.

![A switch, a segmented choice and a card in the clean style, in three themes](picture-clean.webp)

```js
BirdUI.style('clean');
console.log(BirdUI.style()); // 'clean'
```

The birds stay where they are when the style changes, and every value stays too. The `html` element has `data-bird-style` with the name of the style, and it fires `birdstyle` when the style changes.

Both styles work with every [theme](themes.md). In the clean style a control that is on fills with colored glaze, buttons sink in when they are pressed, and a control that is disabled has no glaze at all. That shows the state even without a single bird, which makes it the better choice for dense forms.
