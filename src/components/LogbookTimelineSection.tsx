import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, FileText, Calendar, Sparkles } from 'lucide-react';
import { ScrambleText } from './MotionPrimitives';
import { LiquidCard } from './LiquidCard';

gsap.registerPlugin(ScrollTrigger);

interface LogbookTimelineProps {
  onOpenLogbook?: () => void;
}

interface LogbookChapter {
  id: number;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  evidence: string;
}

const LOGBOOK_CHAPTERS: LogbookChapter[] = [
  {
    id: 1,
    title: 'Problem Statement',
    date: '29-09-26 to 10-10-26',
    tags: ['4Ws Canvas', 'SDG 3 & 11', 'Scoping'],
    summary:
      'Over 450 students enter Galaxy English Medium School, Fudam, Diu within a 25-minute morning window. Manual gate inspection averaged 4.5s/student, created bottlenecks, and suffered from subjective fatigue.',
    evidence:
      'Goal defined: deliver sub-100ms, unbiased, privacy-preserving visual mask screening with zero recurring security hardware costs.',
  },
  {
    id: 2,
    title: 'Research & User Empathy',
    date: '06-10-26 to 10-10-26',
    tags: ['Empathy Map', 'Interviews', 'Stakeholders'],
    summary:
      'Interviewed security personnel, teachers, and students to build a 2×2 Say/Think/Do/Feel empathy map. Observed 28% mask slippage beneath the chin before reaching gates.',
    evidence:
      'Stakeholders emphasized ethical trust: zero facial recording, zero persistent storage, and friendly advisory rather than confrontation.',
  },
  {
    id: 3,
    title: 'Dataset Collection',
    date: '31-10-26 to 03-11-26',
    tags: ['1,420 Samples', 'Consent', 'Bias Audit'],
    summary:
      'Collected 1,420 balanced samples (728 With Mask, 692 Without Mask) across personal webcams and supervised campus checkpoints with explicit participant consent.',
    evidence:
      'Included 3-ply surgical, dark cotton cloth, and white N95 masks across bright sunlight (42%), indoor light (38%), and low-light hallways (20%).',
  },
  {
    id: 4,
    title: 'Preprocessing',
    date: '01-11-26 to 03-11-26',
    tags: ['224×224 Crop', 'Normalization', '70/15/15 Split'],
    summary:
      'Removed 118 blurred frames, cropped facial regions of interest to 224×224 pixels, scaled RGB intensities to [0.0, 1.0], and applied adaptive illumination equalization.',
    evidence:
      'Partitioned into 994 training (70%), 213 validation (15%), and 213 unseen test images (15%) with strict stratification.',
  },
  {
    id: 5,
    title: 'Model Training',
    date: '03-11-26 to 09-11-26',
    tags: ['MobileNet v2', 'TensorFlow.js', 'WebGL'],
    summary:
      'Trained a depthwise-separable MobileNet v2 transfer learning classifier paired with a spatial cheek-to-airway occlusion analyzer and 5-frame temporal smoothing.',
    evidence:
      'Reached 98.2% training accuracy (0.068 loss) and 96.7% validation accuracy (0.094 loss) without overfitting.',
  },
  {
    id: 6,
    title: 'Testing & Evaluation',
    date: '11-11-26 to 16-11-26',
    tags: ['96.4% Accuracy', '420 Live Trials', 'Feedback Grid'],
    summary:
      'Executed 420 live trials across 30 students, 5 faculty mentors, and 3 gate staff. Validated confusion matrix on 213 unseen samples (106 TP, 100 TN, 4 FP, 3 FN).',
    evidence:
      'Verified optimal range (1.0m–2.2m) and added Web Audio advisory tones plus loose-nose coverage warnings.',
  },
  {
    id: 7,
    title: 'Deployment',
    date: '17-11-26 to 18-11-26',
    tags: ['On-Device PWA', 'Firebase Hosting', 'Zero Server'],
    summary:
      'Packaged into a zero-install progressive web application running purely client-side inside standard desktop and mobile browsers via WebGL/Canvas.',
    evidence:
      'Eliminated server upload latency completely, honoring DPDPA and CBSE responsible AI data minimization guidelines.',
  },
  {
    id: 8,
    title: 'Conclusion & Future Scope',
    date: '19-12-26',
    tags: ['RTSP CCTV', 'Multi-Face', 'CBSE Submission'],
    summary:
      'Consolidated final CBSE Class XII Subject Code 843 Capstone Logbook, pitch video, and live interactive showcase for examiner review on the IBM platform.',
    evidence:
      'Future roadmap: parallel multi-face crowd queue tracking, RTSP IP camera bridge, and optional GPIO gate turnstile relay.',
  },
];

export const LogbookTimelineSection: React.FC<LogbookTimelineProps> = ({ onOpenLogbook }) => {
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 80%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.from('.logbook-item', {
        y: 34,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="logbook"
      ref={sectionRef}
      className="py-12 md:py-16 relative border-t border-white/[0.08]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Full Logbook Modal Trigger */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 md:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan mb-3">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <ScrambleText text="03 · CBSE AI CAPSTONE LOGBOOK" />
            </div>
            <h2 className="text-fluid-h2 text-brand-text">
              Eight documented milestones <span className="gradient-text">from problem to pitch.</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-brand-muted">
              Click any entry along the timeline to inspect methodology details, dates, and empirical capstone evidence.
            </p>
          </div>

          {onOpenLogbook && (
            <button
              type="button"
              onClick={onOpenLogbook}
              className="btn-secondary shrink-0 self-start md:self-auto"
            >
              <FileText className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
              <span>Open Printable CBSE Logbook</span>
            </button>
          )}
        </div>

        {/* Vertical Timeline with Alternating Left/Right Glass Cards & Scroll Spine */}
        <div className="relative">
          {/* Center Spine on Desktop, Left Spine on Mobile */}
          <div className="absolute left-5 md:left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-white/10">
            <div
              ref={spineRef}
              className="w-full h-full origin-top rounded-full"
              style={{
                background: 'var(--grad)',
                boxShadow: '0 0 16px rgba(0, 229, 255, 0.55)',
              }}
            />
          </div>

          <div className="space-y-4 md:space-y-5">
            {LOGBOOK_CHAPTERS.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              const isOpen = expandedId === entry.id;

              return (
                <div
                  key={entry.id}
                  className={`logbook-item relative flex flex-col md:flex-row items-start ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node Marker */}
                  <div
                    className={`absolute left-5 md:left-1/2 -translate-x-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-all ${
                      isOpen
                        ? 'bg-brand-cyan text-[#070B14] border-white shadow-glow-cyan'
                        : 'bg-[#0B1220] text-brand-cyan border-brand-cyan/40'
                    }`}
                  >
                    0{entry.id}
                  </div>

                  {/* Card Container */}
                  <div
                    className={`w-full md:w-[calc(50%-2.25rem)] pl-14 md:pl-0 ${
                      isLeft ? 'md:pr-4' : 'md:pl-4'
                    }`}
                  >
                    <LiquidCard
                      className={`p-5 sm:p-6 transition-colors ${
                        isOpen ? 'border-brand-cyan/45' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : entry.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left cursor-pointer focus-visible:outline-none"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-brand-cyan">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            {entry.date}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-brand-muted transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-brand-cyan' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="font-heading font-bold text-lg text-brand-text mb-2">
                          {entry.title}
                        </h3>

                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/[0.05] border border-white/10 text-brand-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 mt-3 border-t border-white/10 space-y-2.5 text-sm text-brand-muted leading-relaxed">
                              <p className="text-brand-text/90">{entry.summary}</p>
                              <p className="text-xs font-mono text-brand-cyan/90 bg-brand-cyan/[0.06] border border-brand-cyan/20 rounded-xl p-3">
                                {entry.evidence}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </LiquidCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
