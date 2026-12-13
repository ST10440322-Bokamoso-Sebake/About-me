import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';
import './styles/themes.css';
import './styles/animations.css';
import Header from './components/Header';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import About from './components/About';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Loader from './components/Loader';
import YarnScrollCanvas from './components/YarnScrollCanvas';
import YarnScrollProgress from './components/YarnScrollProgress';
import PageTurnSection from './components/PageTurnSection';
import InteractiveResume from './pages/InteractiveResume';

/* ── Main Portfolio Page ── */
function Portfolio() {
  const [theme, setTheme] = useState('dark');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', newTheme);
  };

  return (
    <div className="App drafting-grid min-h-screen bg-[var(--background)] text-[var(--text-primary)] transition-colors duration-300 relative">
      {isLoading && <Loader finishLoading={() => setIsLoading(false)} />}
      <div className={`transition-opacity duration-700 ${isLoading ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        <YarnScrollCanvas theme={theme} />
        <YarnScrollProgress />

        <a href="#main-content" className="skip-to-main">Skip to main content</a>
        <Header theme={theme} toggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10">
          <Hero />
          <TechMarquee />

          <PageTurnSection pageNumber="01" label="SECTION // STACK">
            <Skills />
          </PageTurnSection>

          <PageTurnSection pageNumber="02" label="SECTION // SELECTED WORK">
            <Projects />
          </PageTurnSection>

          <PageTurnSection pageNumber="03" label="SECTION // JOURNEY &amp; LEADERSHIP">
            <Journey />
          </PageTurnSection>

          <PageTurnSection pageNumber="04" label="SECTION // ABOUT &amp; INTERESTS">
            <About />
            <Interests />
          </PageTurnSection>

          <PageTurnSection pageNumber="05" label="SECTION // CONTACT">
            <Contact />
          </PageTurnSection>
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}

/* ── Route-level 3D Page-Turn Transition ── */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div className="book-stage">
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          className="book-page"
          initial={{ opacity: 0, rotateY: 28, transformOrigin: 'left center' }}
          animate={{ opacity: 1, rotateY: 0 }}
          exit={{ opacity: 0, rotateY: -28 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Portfolio />} />
            <Route path="/resume" element={<InteractiveResume />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Root App with Routing ── */
function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
