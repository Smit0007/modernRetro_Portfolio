import React from 'react';
import { useScrollReveal } from './hooks/useScrollReveal.js';
import CustomCursor from './components/CustomCursor.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import NotableWork from './components/NotableWork.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  useScrollReveal();

  return (
    <div className="page-shell">
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main className="container" id="main-content">
        <Hero />
        <div className="reveal">
          <Projects />
        </div>
        <div className="reveal">
          <NotableWork />
        </div>
        <div className="reveal">
          <Skills />
        </div>
        <div className="reveal">
          <Experience />
        </div>
        <div className="reveal">
          <About />
        </div>
        <div className="reveal">
          <Contact />
        </div>
      </main>
    </div>
  );
}
