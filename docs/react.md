# React

The kit puts its own element around each input. Give it a wrapper to do that in, and React and the kit stay out of each other's way.

```jsx
import { useEffect, useRef } from 'react';
import BirdUI from 'bird-ui-kit';

export function Birds({ children }) {
  const box = useRef(null);
  useEffect(() => {
    BirdUI.start({ root: box.current });
  }, []);
  return <span ref={box}>{children}</span>;
}
```

Inside it, use inputs as always. Values can be controlled by React.

```jsx
import { useState } from 'react';
import { Birds } from './Birds.jsx';

export function Settings() {
  const [on, setOn] = useState(true);
  const [volume, setVolume] = useState(40);
  return (
    <form>
      <Birds>
        <input type="checkbox" id="sound" data-birds="toggle" checked={on} onChange={e => setOn(e.target.checked)} />
      </Birds>
      <label htmlFor="sound">Sound is {on ? 'on' : 'off'}</label>

      <Birds>
        <input type="range" id="level" data-birds value={volume} onChange={e => setVolume(+e.target.value)} />
      </Birds>
      <label htmlFor="level">Volume {volume}</label>
    </form>
  );
}
```

When React removes the component, its birds leave by themselves. For events that only the kit has, such as `confirm`, use a ref and `addEventListener`. Do not change `className` on the input itself, because the kit has a class there.
