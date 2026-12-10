import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { LiveBackground, BackgroundDetectionMood } from './components/LiveBackground';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Detector } from './components/Detector';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LogbookTimelineSection } from './components/LogbookTimelineSection';
import { ModelTechSection } from './components/ModelTechSection';
import { FeaturesBentoSection } from './components/FeaturesBentoSection';
import { UseCasesSection } from './components/UseCasesSection';
import { Team } from './components/Team';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { LogbookModal } from './components/LogbookModal';
import { GlossaryModal } from './components/GlossaryModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [currentLang, setCurrentLang] = useState<'en' | 'gu'>('en');
  const [showLogbookModal, setShowLogbookModal] = useState(false);
  const [showGlossaryModal, setShowGlossaryModal] = useState(false);
  const [detectionMood, setDetectionMood] = useState<BackgroundDetectionMood>('idle');

  // Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-brand-cyan/30 selection:text-brand-text">
      {/* 4-Layer Live WebGL Aurora + Neural Particle + 3D Mesh Background */}
      <LiveBackground detectionMood={detectionMood} />

      {/* Shield/Mask Draw Preloader + Curtain Reveal */}
      <Preloader />

      {/* Custom Pointer Dot & Trailing Glass Ring (Desktop) */}
      <CustomCursor />

      {/* A. Floating Liquid Glass Navbar + Scroll Progress */}
      <Nav
        currentLang={currentLang}
        onToggleLang={() => setCurrentLang(currentLang === 'en' ? 'gu' : 'en')}
        onOpenLogbook={() => setShowLogbookModal(true)}
        onOpenGlossary={() => setShowGlossaryModal(true)}
      />

      {/* Main Content Landmark — Sections B through K */}
      <main id="main-content" className="flex-1">
        {/* B. Hero */}
        <Hero
          currentLang={currentLang}
          onDemoClick={() => scrollTo('demo')}
          onExploreClick={() => scrollTo('how-it-works')}
          onOpenLogbook={() => setShowLogbookModal(true)}
        />

        {/* C. Live AI Detection Demo (Core Workspace) */}
        <Detector onMoodChange={setDetectionMood} />

        {/* D. How It Works (Pinned Connector Pipeline) */}
        <HowItWorksSection />

        {/* E. Project Logbook Timeline (CBSE Capstone) */}
        <LogbookTimelineSection onOpenLogbook={() => setShowLogbookModal(true)} />

        {/* F. Model & Tech (Metrics, Convergence Curve, Confusion Matrix, Marquee) */}
        <ModelTechSection />

        {/* G. Features Bento Grid (Specular Highlight Cards) */}
        <FeaturesBentoSection />

        {/* H. Use Cases & Impact (Horizontal Scroll Gallery + SDGs) */}
        <UseCasesSection />

        {/* I. Team & School (Class XII A & Mentors) */}
        <Team />

        {/* J. FAQ (Spring Accordion) */}
        <FaqSection />

        {/* K. Final CTA (Particle Burst) */}
        <FinalCtaSection
          onStartDemo={() => scrollTo('demo')}
          onOpenLogbook={() => setShowLogbookModal(true)}
        />
      </main>

      {/* L. Liquid Glass Footer */}
      <Footer
        onOpenLogbook={() => setShowLogbookModal(true)}
        onOpenGlossary={() => setShowGlossaryModal(true)}
      />

      {/* Printable Official Logbook & AI Glossary Modals */}
      <LogbookModal isOpen={showLogbookModal} onClose={() => setShowLogbookModal(false)} />
      <GlossaryModal isOpen={showGlossaryModal} onClose={() => setShowGlossaryModal(false)} />
    </div>
  );
}

export default App;
