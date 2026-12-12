import { useCallback, useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter, HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import Loader from './components/Loader/Loader';
import Cursor from './components/Cursor/Cursor';
import Nav from './components/Nav/Nav';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import Seo from './components/Seo';

const CaseStudy = lazy(() => import('./pages/CaseStudy/CaseStudy'));
const GitHubDashboard = lazy(() => import('./pages/GitHubDashboard/GitHubDashboard'));
const Playground = lazy(() => import('./pages/Playground/Playground'));
const BlogList = lazy(() => import('./pages/Blog/BlogList'));
const BlogPost = lazy(() => import('./pages/Blog/BlogPost'));

// Hash routing only for static previews that can't rewrite deep links.
// Production (Vercel) uses clean URLs — see vercel.json.
const Router = import.meta.env.VITE_HASH_ROUTER === 'true' ? HashRouter : BrowserRouter;

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleDone = useCallback(() => setLoading(false), []);

  useEffect(() => {
    // Failsafe: the page always becomes usable, whatever the loader does.
    const failsafe = setTimeout(() => setLoading(false), 6000);
    return () => clearTimeout(failsafe);
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <Seo />
        <Loader onDone={handleDone} />
        <div className="noise-overlay" aria-hidden="true" />
        <div className="vignette" aria-hidden="true" />
        <Cursor />
        <Nav />
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Routes>
            <Route path="/" element={<Home ready={!loading} />} />
            <Route path="/work/:id" element={<CaseStudy />} />
            <Route path="/github" element={<GitHubDashboard />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<Home ready={!loading} />} />
          </Routes>
        </Suspense>
        <Footer />
      </Router>
    </ErrorBoundary>
  );
}
