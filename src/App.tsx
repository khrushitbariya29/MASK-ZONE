import React, { useState } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Detector } from './components/Detector';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { TechStack } from './components/TechStack';
import { AboutCapstone } from './components/AboutCapstone';
import { Footer } from './components/Footer';
import { LogbookModal } from './components/LogbookModal';
import { GlossaryModal } from './components/GlossaryModal';

export const App: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<'en' | 'gu'>('en');
  const [showLogbookModal, setShowLogbookModal] = useState(false);
  const [showGlossaryModal, setShowGlossaryModal] = useState(false);

  const toggleLanguage = () => {
    setCurrentLang((prev) => (prev === 'en' ? 'gu' : 'en'));
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-brand-bg text-brand-text">
      {/* 1. Sticky Navigation */}
      <Nav currentLang={currentLang} onToggleLang={toggleLanguage} />

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {/* 2. Compact Hero */}
        <Hero
          currentLang={currentLang}
          onStartDetection={() => scrollTo('detect')}
          onLearnMore={() => scrollTo('how-it-works')}
        />

        {/* 3. Main Detection Tool (Directly After Hero) */}
        <Detector />

        {/* 4. Core Features & Benefits */}
        <Features />

        {/* 5. How It Works (4-Step Stepper) */}
        <HowItWorks />

        {/* 6. Technology Stack & Model Behavior */}
        <TechStack />

        {/* 7. About / CBSE Capstone & Condensed Logbook Accordions */}
        <AboutCapstone
          onOpenLogbook={() => setShowLogbookModal(true)}
          onOpenGlossary={() => setShowGlossaryModal(true)}
        />
      </main>

      {/* 8. Footer */}
      <Footer onOpenLogbook={() => setShowLogbookModal(true)} />

      {/* Official CBSE Logbook Printable / PDF Modal */}
      <LogbookModal
        isOpen={showLogbookModal}
        onClose={() => setShowLogbookModal(false)}
      />

      {/* Project AI Glossary Modal */}
      <GlossaryModal
        isOpen={showGlossaryModal}
        onClose={() => setShowGlossaryModal(false)}
      />
    </div>
  );
};

export default App;
