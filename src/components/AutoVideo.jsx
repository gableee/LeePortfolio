import { useEffect, useRef, useState } from 'react';
import useNearViewport from '../lib/useNearViewport';

// A silent screen recording that plays as soon as it is on screen, with a pause button
// (a pause control is required for auto-playing media, WCAG 2.2.2).
// `name` maps to /media/<name>.mp4 with a poster at /frames/<name>.jpg.
export default function AutoVideo({ name, label, eager = false }) {
  const ref = useRef(null);
  const [container, ready] = useNearViewport(eager);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !ready || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.35 && !motion.matches && !userPaused.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [name, ready]);

  const toggle = () => {
    const v = ref.current;
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}); }
    else { userPaused.current = true; v.pause(); }
  };

  return (
    <div className="vid" ref={container}>
      <video
        key={name}
        ref={ref}
        src={`/media/${name}.mp4`}
        poster={ready ? `/frames/${name}.jpg` : undefined}
        muted loop playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="vid-btn"
        onClick={e => { e.preventDefault(); e.stopPropagation(); toggle(); }}
        aria-label={playing ? 'Pause video' : 'Play video'}
      >
        {playing
          ? <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3" width="3" height="10" rx="1" /><rect x="9" y="3" width="3" height="10" rx="1" /></svg>
          : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z" /></svg>}
        <span>{playing ? 'Pause' : 'Play'}</span>
      </button>
    </div>
  );
}
