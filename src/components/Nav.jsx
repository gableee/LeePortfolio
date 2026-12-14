import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { store } from '../lib/shared';

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('theme', next);
    setTheme(next);
  };
  return [theme, toggle];
}

// links: [{ label, href }] — "#id" stays on the page, "/path#id" goes through the router.
// spy: highlight the link of the section being read. progress: reading bar for story pages.
export default function Nav({ links, spy = false, progress = false }) {
  const [theme, toggle] = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState(null);
  const bar = useRef(null);
  const indicator = useRef(null);
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = e => {
      if (!nav.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  useEffect(() => {
    const sections = spy ? links.map(l => document.getElementById(l.href.slice(1))).filter(Boolean) : [];
    const on = () => {
      setScrolled(scrollY > 8);
      if (spy) {
        const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        const threshold = Math.min(innerHeight * .42, 320);
        const active = atBottom ? sections.at(-1) : sections.findLast(s => s.getBoundingClientRect().top <= threshold);
        setCurrent(active?.id ?? null);
      }
      if (bar.current) {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.current.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
      }
    };
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    on();
    return () => {
      removeEventListener('scroll', on);
      removeEventListener('resize', on);
    };
  }, [spy, links]);

  useLayoutEffect(() => {
    if (!spy) return;
    const line = indicator.current;
    const active = nav.current.querySelector('a[aria-current]');
    if (!active) return;
    const align = () => {
      line.style.transform = `translateX(${active.offsetLeft}px)`;
      line.style.width = `${active.offsetWidth}px`;
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(line.parentElement);
    observer.observe(active.parentElement);
    observer.observe(active);
    return () => observer.disconnect();
  }, [spy, current]);

  return (
    <nav ref={nav} className={`nav${scrolled ? ' scrolled' : ''}`}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => {
        if (open && e.key === 'Escape') {
          setOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <div className="wrap">
        <Link className="home" to="/" onClick={() => setOpen(false)}>{profile.name}</Link>
        <button type="button" ref={menuButton} className="pen menu-toggle"
          aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <div id="nav-links" className={open ? 'links open' : 'links'}
          onClick={e => { if (e.target.closest('a')) setOpen(false); }}>
          {links.map(l => l.href.startsWith('#')
            ? <a key={l.href} href={l.href} aria-current={current === l.href.slice(1) ? 'location' : undefined}>{l.label}</a>
            : <Link key={l.href} to={l.href}>{l.label}</Link>)}
          <button className="pen" onClick={toggle}>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
        </div>
        {spy && <span className="nav-indicator" ref={indicator} hidden={!current} aria-hidden="true" />}
        {progress && <span className="progress" ref={bar} aria-hidden="true" />}
      </div>
    </nav>
  );
}
