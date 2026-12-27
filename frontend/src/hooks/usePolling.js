import { useEffect, useRef } from 'react';

// Calls `callback` every `delay` ms while the tab is visible. Always runs the latest callback.
export default function usePolling(callback, delay) {
  const saved = useRef(callback);
  useEffect(() => {
    saved.current = callback;
  }, [callback]);

  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) saved.current();
    }, delay);
    return () => clearInterval(id);
  }, [delay]);
}
