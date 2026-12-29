# Password

Every character is a bird that tucks its head under its wing. The button at the end sends them away and shows the text.

```html live
<input type="password" id="password" data-birds placeholder="Type here" autocomplete="current-password">
<label for="password">Password</label>
```

```js live
const password = document.getElementById('password');
password.addEventListener('input', () => console.log(password.value.length, 'characters'));
```

## Options

| Attribute | What it does |
| --- | --- |
| `placeholder`, `autocomplete`, `maxlength`, `required` | As on any password field. Password managers work. |
| `disabled` | The field cannot be edited. |

The field is between 200 and 320 pixels wide, as the space allows.

## Events

`input` and `change`. Read `value`.

## Keyboard

It is a normal text field: typing, selecting, copying and pasting work as usual. The Show button is the next stop of the Tab key.
