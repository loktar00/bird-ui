# Seed title

The title of this page is a control too. The words are written on the ground with seed, then the flock comes to eat it and stays.

```html
<h1 data-birds="title" data-height="200">Good morning</h1>
```

It knows the letters A to Z and the digits, always as capitals. Other characters are left out. The letters are as large as the element around the heading allows, up to `data-height` pixels, and a narrow page gets one word per line.

The heading stays in the page as real text for screen readers and search engines. These birds are more [shy](shy-birds.md) than the others: move the mouse through the letters.

Throw new seed with an event:

```js
document.querySelector('h1').dispatchEvent(new Event('throwseed'));
```
