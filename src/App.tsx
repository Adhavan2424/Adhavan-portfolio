import { useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { EmailModal } from './components/EmailModal';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Internship } from './components/Internship';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';

export function App() {
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="ambient-backdrop" aria-hidden="true">
        <span className="ambient-orb ambient-orb--purple" />
        <span className="ambient-orb ambient-orb--blue" />
        <span className="ambient-orb ambient-orb--deep" />
      </div>

      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <Hero onOpenEmail={() => setEmailModalOpen(true)} />
        <div className="section-divider" aria-hidden="true" />
        <About />
        <div className="section-divider" aria-hidden="true" />
        <Skills />
        <div className="section-divider" aria-hidden="true" />
        <Experience />
        <div className="section-divider" aria-hidden="true" />
        <Education />
        <div className="section-divider" aria-hidden="true" />
        <Projects />
        <div className="section-divider" aria-hidden="true" />
        <Achievements />
        <div className="section-divider" aria-hidden="true" />
        <Internship />
        <div className="section-divider" aria-hidden="true" />
        <Contact onOpenEmail={() => setEmailModalOpen(true)} />
      </main>

      <Footer onOpenEmail={() => setEmailModalOpen(true)} />

      <EmailModal
        isOpen={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
      />
    </>
  );
}

export default App;
