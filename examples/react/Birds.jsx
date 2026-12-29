import { useEffect, useRef } from 'react';
import BirdUI from 'bird-ui-kit';

export function Birds({ children }) {
  const box = useRef(null);
  useEffect(() => {
    BirdUI.start({ root: box.current });
  }, []);
  return <span ref={box}>{children}</span>;
}
