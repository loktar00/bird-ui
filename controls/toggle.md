# Toggle

A switch for something that is on or off. The birds are the thumb: they cross to the other side when it changes.

```html live
<input type="checkbox" id="notifications" data-birds="toggle" checked>
<label for="notifications">Notifications</label>
```

```js live
const notifications = document.getElementById('notifications');
notifications.addEventListener('change', () => {
  console.log(notifications.checked ? 'On' : 'Off');
});
```

## Options

| Attribute | What it does |
| --- | --- |
| `data-size="small"` | A smaller switch, 108 by 54 pixels instead of 146 by 72. |
| `checked`, `disabled` | As on any checkbox. The birds of a disabled switch are asleep. |

## Events

`input` and `change`, as on any checkbox. Read `checked`.

## Keyboard

Space switches it. Screen readers announce it as a switch.
