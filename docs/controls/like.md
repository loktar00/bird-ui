# Like

Birds fill a heart-shaped nest and the count goes up by one.

```html live
<input type="checkbox" id="like" data-birds="like" data-count="128">
<label for="like">Like</label>
```

```js live
const like = document.getElementById('like');
like.addEventListener('change', () => console.log(like.checked ? 'Liked' : 'Not any more'));
```

## Options

| Attribute | What it does |
| --- | --- |
| `data-count="128"` | The number shown while it is off. |
| `checked`, `disabled` | As on any checkbox. |

## Events

`input` and `change`. Read `checked`.

## Keyboard

Space.
