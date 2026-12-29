# Changelog

## Unreleased

- Fixed: black boxes in place of nests and ceramic, seen in Brave on Android. The pictures of the controls now stay when the browser loses its graphics memory.
- Controls and birds are a little smaller on phones. `BirdUI.size()` and the option `size` set any other size.
- The website has a menu on small screens, and small controls share a row there.
- The website has a picture and a description for link previews.
- Less memory on phones: a slightly smaller canvas for the birds, and only the pictures of the current theme are kept.

## 0.1.0

First version.

- Fourteen controls: toggle, checkbox, radio, slider, segmented choice, hold button, password, stepper, rating, like, loading, music player, notification card and theme picker.
- Six flocks and two styles: nests woven from twigs, and clean, which is glazed ceramic in the colors of the theme.
- Nests and ceramic are painted in background threads. Works under a strict Content-Security-Policy, with or without them.
- Shy birds that keep away from the mouse.
- A website with the documentation and a page with all controls at a glance. Its music player plays "Come On Down" by Loktar.
- A title that is written in seed and then spelled by birds.
- One ready file with three.js inside, and an ES module that uses the three.js of your project.
