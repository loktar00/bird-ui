# Performance and browser support

All birds share one canvas, whatever the number of controls. They are drawn as instances, so a flock takes a handful of draw calls.

- Controls that are off screen are not simulated and not drawn.
- When no bird flies, the kit works 30 times a second and only draws when a bird has moved.
- If frames get slow while birds fly, the kit simplifies the shadows and thins out the flocks in two steps. It never lowers the resolution.
- Shaders are compiled in the background, and nests are painted in short pieces, so the page stays responsive while it starts.
- If the graphics context is lost, for example after sleep, the picture comes back by itself.

`BirdUI.quality` tells the current step: 3 is full, 1 is the lightest.

## Size

`bird-ui.js` has about 640 KB, or 180 KB compressed. Almost all of it is three.js. If your project uses three.js already, take the module: it adds about 75 KB compressed.

## Browsers

The kit needs WebGL 2 and the CSS selector `:has()`. That means Chrome and Edge 105, Safari 15.4, Firefox 121, or anything newer. The automatic tests run in Chromium.
