# Removing it again

Take a control out of the page and its birds go with it. There is nothing to clean up.

To remove the kit from a running page, call `stop`.

```js
BirdUI.stop();
```

The canvas, the nests, the colors and the listeners are gone. What is left are your plain inputs, with the values they have now. `BirdUI.start()` brings everything back.

To remove it from your project, delete the script and the `data-birds` attributes. Nothing else depends on it, except for the events that only the kit has, such as `confirm` and `dismiss`.
