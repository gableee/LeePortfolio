import { useEffect, useRef, useState } from 'react';

// Load once, shortly before the visitor reaches the section.
export default function useNearViewport(eager = false) {
  const ref = useRef(null);
  const [ready, setReady] = useState(eager || !('IntersectionObserver' in window));
  useEffect(() => {
    if (ready) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: '800px 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ready]);
  return [ref, ready];
}
