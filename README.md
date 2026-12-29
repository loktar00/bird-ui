# Bird UI

Form controls operated by flocks of tiny 3D birds.

**[Live site and docs](https://loktar00.github.io/bird-ui/)** · **[All controls](https://loktar00.github.io/bird-ui/controls.html)**

[![The words Bird UI, spelled by a flock of songbirds](docs/picture.webp)](https://loktar00.github.io/bird-ui/)

Every control is a real input or button first, with its own value, events, label and keyboard support. The birds are what brings it to life: they fly in, eat a little seed and huddle together until they form the thumb, the check mark or the fill.

- Fourteen controls, six flocks, two styles: woven nests and glazed ceramic
- One file to copy, nothing to configure
- Works with plain HTML, React and Vue
- [Accessible by design](docs/accessibility.md): real native inputs, full keyboard support, and it respects reduced motion
- Works without WebGL

## Quick start

Copy [`dist/bird-ui.js`](dist/bird-ui.js) next to your page.

```html
<input type="checkbox" id="hello" data-birds>
<label for="hello">Say hello</label>

<script src="bird-ui.js"></script>
<script>
  BirdUI.start({ theme: 'songbirds' });
</script>
```

With a bundler, add this repository and three.js to your project and import the module. It uses the three.js you have, from version 0.158 on.

```js
import BirdUI from 'bird-ui-kit';

BirdUI.start({ theme: 'songbirds' });
```

![A switch, a segmented choice and a card in glazed ceramic, in three themes](docs/picture-clean.webp)

## Documentation

[Getting started](docs/getting-started.md)

**Controls**: [toggle](docs/controls/toggle.md), [checkbox](docs/controls/checkbox.md), [radio buttons](docs/controls/radio.md), [slider](docs/controls/slider.md), [segmented choice](docs/controls/segmented-choice.md), [hold button](docs/controls/hold-button.md), [password](docs/controls/password.md), [stepper](docs/controls/stepper.md), [rating](docs/controls/rating.md), [like](docs/controls/like.md), [loading](docs/controls/loading.md), [music player](docs/controls/music-player.md), [notification card](docs/controls/notification-card.md), [theme picker](docs/controls/theme-picker.md)

**Guides**: [themes](docs/themes.md), [styles](docs/styles.md), [shy birds](docs/shy-birds.md), [seed title](docs/seed-title.md), [reduced motion and accessibility](docs/accessibility.md), [performance and browser support](docs/performance.md), [React](docs/react.md), [Vue](docs/vue.md), [removing it again](docs/removing.md)

The website is the `docs` folder: open `docs/index.html` through any web server. `docs/controls.html` has all controls on one page, and its music player plays "Come On Down" by Loktar. Small projects to start from are in [`examples`](examples).

Inspired by the petal controls by [@crtvTeknologist](https://x.com/crtvTeknologist/status/2137944705765617809).

## Build and test

```sh
npm ci
npm run build
npm test
```

## License

The code is MIT, see [LICENSE](LICENSE). The song "Come On Down" (`song.mp3`) is copyright Loktar and is not covered by it. three.js and the typeface of the website have licenses of their own, see [THIRD-PARTY.md](THIRD-PARTY.md).
