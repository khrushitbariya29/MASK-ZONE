import React, { useState } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Overview } from './components/Overview';
import { ProblemScoping } from './components/ProblemScoping';
import { Empathy } from './components/Empathy';
import { Solution } from './components/Solution';
import { DataAcquisition } from './components/DataAcquisition';
import { DataExploration } from './components/DataExploration';
import { AiModelling } from './components/AiModelling';
import { ModelEvaluation } from './components/ModelEvaluation';
import { Detector } from './components/Detector';
import { AiEthicsSdg } from './components/AiEthicsSdg';
import { Testing } from './components/Testing';
import { Team } from './components/Team';
import { Timeline } from './components/Timeline';
import { DocumentationVideo } from './components/DocumentationVideo';
import { Footer } from './components/Footer';
import { LogbookModal } from './components/LogbookModal';
import { GlossaryModal } from './components/GlossaryModal';
import { AmbientGlow } from './components/AmbientGlow';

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
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text selection:bg-brand-primary selection:text-black relative overflow-x-hidden">
      {/* Dynamic Cursor Spotlight & Ambient Drifting Orbs */}
      <AmbientGlow />

      {/* Sticky Navigation */}
      <Nav
        currentLang={currentLang}
        onToggleLang={toggleLanguage}
        onOpenLogbook={() => setShowLogbookModal(true)}
        onOpenGlossary={() => setShowGlossaryModal(true)}
      />

      {/* Main Content Landmark */}
      <main id="main-content" className="flex-1">
        {/* 00. Hero / Home */}
        <Hero
          currentLang={currentLang}
          onDemoClick={() => scrollTo('demo')}
          onExploreClick={() => scrollTo('overview')}
          onOpenLogbook={() => setShowLogbookModal(true)}
        />

        {/* 01. Live In-Browser AI Detection Workspace (Primary Focus) */}
        <Detector />

        {/* 02. Academic Overview & Objectives */}
        <Overview />

        {/* 02. Problem Scoping & 4Ws Canvas */}
        <ProblemScoping />

        {/* 03. User Empathy & Stakeholder Map */}
        <Empathy />

        {/* 04. Brainstorming & Selection */}
        <Solution />

        {/* 05. Data Acquisition & Sourcing */}
        <DataAcquisition />

        {/* 06. Data Exploration Laboratory */}
        <DataExploration />

        {/* 07. AI Modelling & Neural Architecture */}
        <AiModelling />

        {/* 08. Model Evaluation & Confusion Matrix */}
        <ModelEvaluation />

        {/* 10. AI Ethics & UN SDGs */}
        <AiEthicsSdg />

        {/* 11. Testing & Stakeholder Feedback */}
        <Testing />

        {/* 12. The Capstone Team & Mentorship */}
        <Team />

        {/* 13. Timeline & Milestones */}
        <Timeline />

        {/* 14. Documentation & Video Pitch */}
        <DocumentationVideo onOpenLogbook={() => setShowLogbookModal(true)} />
      </main>

      {/* Footer */}
      <Footer
        onOpenLogbook={() => setShowLogbookModal(true)}
        onOpenGlossary={() => setShowGlossaryModal(true)}
      />

      {/* Official CBSE Logbook Printable / PDF Modal */}
      <LogbookModal
        isOpen={showLogbookModal}
        onClose={() => setShowLogbookModal(false)}
      />

      {/* Project AI Glossary Modal for Evaluators */}
      <GlossaryModal
        isOpen={showGlossaryModal}
        onClose={() => setShowGlossaryModal(false)}
      />
    </div>
  );
};

export default App;
