# Music player

Play, pause and seek. The birds sit on a wire that moves with the sound: low notes on the left, high ones on the right.

```html live
<button id="music" data-birds="music" data-src="song.mp3" data-label="Morning song"></button>
<span>Morning song</span>
```

```js live
const music = document.getElementById('music');
music.addEventListener('play', () => console.log('Playing'));
music.addEventListener('seek', event => console.log('Now at', event.detail.time, 'seconds'));
```

## Options

| Attribute | What it does |
| --- | --- |
| `data-src` | Any audio file the browser can play: an address, or a `data:` address. |
| `data-label` | The name of the piece, for screen readers. |

The birds learn the song before it plays, so the file is loaded when the player comes into view. If it comes from another server that does not allow this (CORS), it still plays, but the birds only sway. No file comes with the kit.

## Events

`play`, `pause`, `seek` and `ended`. Each has the position in seconds in `event.detail.time`.

## Keyboard

Space or Enter on the round button plays and pauses. The wire is a stop of its own: the arrow keys move by 5 seconds, Page Up and Page Down by 15.
