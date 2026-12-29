# Shy birds

When the mouse comes close, the nearest birds take off. They circle for a moment or land beside the control, and they come back when the mouse has moved on. If the mouse stays where it is, they get used to it after about a second.

This never gets in the way of using a control:

- Only birds within about 34 pixels react, and never more than a third of a control at once, so its shape stays readable.
- Where every bird counts, as in the rating or the stepper, a bird only hops up and settles on the same place.
- A click works at once, and birds leave you alone while you click or drag.
- Birds that are eating are braver. Birds of a disabled control sleep on, though one may open an eye.
- Nothing happens on touch screens or with reduced motion.

Turn it off for the page or for one control.

```js
BirdUI.start({ shy: false });
BirdUI.shy(true); // and on again
```

```html
<input type="checkbox" data-birds data-shy="false" aria-label="Brave birds">
```
