import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import LightboxProvider from './components/Lightbox';
import Home from './pages/Home';

// story pages load on demand; the home page is what recruiters see first
const VoteX = lazy(() => import('./pages/VoteX'));
const Liwanag = lazy(() => import('./pages/Liwanag'));

// On a route change: jump to the #section if there is one, otherwise to the top.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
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
