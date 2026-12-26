import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import Seo from './components/Seo';
import SiteIntro from './components/layout/SiteIntro';
import SiteLayout from './components/layout/SiteLayout';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Venture from './pages/Venture/Venture';
import Contact from './pages/Contact/Contact';

function ScrollToTopOnRouteChange() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <Seo />
      <SiteIntro />
      <ScrollToTopOnRouteChange />
      <SiteLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/venture" element={<Venture />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="container"><h1>Page not found</h1><p>The page you requested does not exist.</p><Link to="/">Return home</Link></section>} />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  );
}
