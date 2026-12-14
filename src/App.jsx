import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import LightboxProvider from './components/Lightbox';
import Home from './pages/Home';
import { pageMetadata } from './data/seo';

// story pages load on demand; the home page is what recruiters see first
const VoteX = lazy(() => import('./pages/VoteX'));
const Liwanag = lazy(() => import('./pages/Liwanag'));

// On a route change: jump to the #section if there is one, otherwise to the top.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    const { title, url, tags, schema } = pageMetadata(pathname);
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = url;
    for (const [key, value] of Object.entries(tags)) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      document.querySelector('meta[' + attr + '="' + key + '"]').content = value;
    }
    document.querySelector('script[type="application/ld+json"]').textContent = JSON.stringify(schema);
  }, [pathname]);

  const previous = useRef(pathname);
  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = pathname;
    // Return to the project the visitor just read, even after switching stories.
    const link = pathname === '/' && hash === '#projects' && from !== '/'
      ? document.querySelector(`.project-actions a[href="${from}"]`)
      : null;
    const project = link?.closest('.project-overview');
    const target = project || document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'instant' });
      (link || target).focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (from !== pathname) document.querySelector('h1')?.focus({ preventScroll: true });
    }
    project?.classList.add('return-project');
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <LightboxProvider>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          {/* Wait for the lazy story to mount before resolving a chapter link. */}
          <ScrollManager />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/votex" element={<VoteX />} />
            <Route path="/liwanag" element={<Liwanag />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </LightboxProvider>
    </BrowserRouter>
  );
}
