import { useEffect, useRef } from 'preact/compat';

// When a click replaces the button that was pressed, keyboard focus would be lost.
// Attach the returned ref to the element that should take over.
export default function useFocusOnChange(key) {
  const ref = useRef(null);
  const last = useRef(key);
  useEffect(() => {
    if (last.current === key) return;
    last.current = key;
    ref.current?.focus({ preventScroll: true });
  }, [key]);
  return ref;
}
