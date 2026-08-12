import React, { useState, useEffect } from 'react';
import BackgroundEffect from './components/BackgroundEffect';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [theme] = useState('light');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('light');
    root.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }, []);

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-slate-100 selection:bg-teal-500/30">
      {/* Dynamic background effect containing glowing blobs and grids */}
      <BackgroundEffect />

      {/* Floating navigation header */}
      <Navbar theme={theme} />

      {/* Section layout wrapper */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      {/* Footer credits and controls */}
      <Footer />
    </div>
  );
}

export default App;
