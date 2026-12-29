# Contributing

Found a bug? Open an issue with the browser, the system and a few lines of HTML that show it.

To change the code:

1. `npm ci`
2. Edit the files in `src/` (the kit), `docs/*.md` (the documentation) or `website/` (the page around it).
3. `npm test`. It builds everything and runs every example of the documentation in a browser. It uses the Chrome on your computer; set `CHROMIUM` to the path of another Chromium if you like.
4. Commit the built files in `dist/` and `docs/` along with your change.

`docs/index.html` and `docs/site/` are built, so do not edit them by hand.

Please keep three things true: every control stays a native element that works without birds, a bird that has landed stays down, and nothing is loaded from another server.
