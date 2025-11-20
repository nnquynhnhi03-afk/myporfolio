import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Experience from './pages/Experience';
import Sweetener from './pages/Sweetener';
import Foaming from './pages/Foaming';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen w-full overflow-x-hidden notebook-bg font-body text-ink selection:bg-matcha selection:text-ink">
      <ScrollToTop />
      <Navbar />
      
      <main className="w-full pt-6 md:pt-12">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/experience/:id" element={<Experience />} />
            <Route path="/sweetener" element={<Sweetener />} />
            <Route path="/foaming" element={<Foaming />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
