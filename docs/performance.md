# Performance and browser support

All birds share one canvas, whatever the number of controls. They are drawn as instances, so a flock takes a handful of draw calls.

- Controls that are off screen are not simulated and not drawn.
- When no bird flies, the kit works 30 times a second and only draws when a bird has moved.
- When the theme changes, the controls call in their new birds one after the other, over several frames.
- If frames get slow while birds fly, the kit simplifies the shadows and thins out the flocks in two steps. It never lowers the resolution while it runs. On touch screens the canvas of the birds has at most 2.5 pixels for each CSS pixel, and only the pictures of the current theme are kept, which saves memory.
- Nests and ceramic are painted in background threads, and shaders are compiled in the background too, so the page stays responsive while it starts and when the theme changes. Without such threads the painting is cut into short pieces and done between frames.
- If the browser loses its graphics memory, for example after sleep or while a phone shows another app, the birds come back by themselves. The nests are kept in main memory and stay.

`BirdUI.quality` tells the current step: 3 is full, 1 is the lightest.

## Size

`bird-ui.js` has about 657 KB, or 186 KB compressed. Almost all of it is three.js. If your project uses three.js already, take the module: it adds about 84 KB compressed.

## Content Security Policy

The kit works under a strict policy such as `default-src 'self'`. It needs no inline styles and no `eval`. Its background threads start from a `blob:` address, so allow that if you can:

```text
Content-Security-Policy: default-src 'self'; worker-src blob:
```

Without it the browser reports one blocked worker in the console, and the painting is done between frames instead. A song given as a `data:` address also needs `connect-src data:` and `media-src blob:`.

## Browsers

The kit needs WebGL 2 and the CSS selector `:has()`. That means Chrome and Edge 105, Safari 15.4, Firefox 121, or anything newer. Controls in another size than 1 need Firefox 126. The automatic tests run in Chromium.

Browsers that protect against fingerprinting, such as Brave, change or blank what a page reads from a canvas. The kit never reads one, so nothing needs to be switched off for it.
