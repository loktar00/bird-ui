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
