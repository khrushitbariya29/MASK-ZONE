import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Play, Video, CheckCircle2 } from 'lucide-react';

interface DocumentationVideoProps {
  onOpenLogbook: () => void;
}

export const DocumentationVideo: React.FC<DocumentationVideoProps> = ({ onOpenLogbook }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const videoChapters = [
    { time: '00:00 - 00:45', title: 'Problem Scoping & Campus Need', speaker: 'Bariya Khrushit Rajesh' },
    { time: '00:45 - 01:40', title: 'Ethical Data Sourcing & Exploration', speaker: 'Jaimik Vimal Bamaniya' },
    { time: '01:40 - 03:00', title: 'Live Neural Model Demonstration', speaker: 'Prince Rahul Solanki' },
    { time: '03:00 - 04:00', title: 'Empirical Testing & Confusion Matrix', speaker: 'Solanki Rutvik Anilkumar' },
    { time: '04:00 - 04:45', title: 'SDG Impact & Team Reflections', speaker: 'Manthan Nitinkumar Siddhpura' }
  ];

  return (
    <section id="documentation" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-brand-primary/10 text-brand-primary border border-brand-primary/30 mb-3 shadow-sm">
            <FileText className="w-3.5 h-3.5" />
            <span>14 · DOCUMENTATION & VIDEO SHOWCASE</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Official Capstone Dossier & Presentation
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Complete academic records, supervisor endorsements, and video pitch prepared for CBSE Class XII Practical Examination & IBM Platform Submission.
          </p>
        </motion.div>

        {/* 2-Column Grid: Official Logbook Dossier + Video Pitch Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          
          {/* Documentation Dossier Bento (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bento-card p-6 sm:p-7 border border-brand-border bg-brand-surface shadow-mibi-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-2xl bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-brand-primary font-bold uppercase tracking-wider block">
                    CBSE CAPSTONE DOSSIER
                  </span>
                  <h3 className="font-heading font-bold text-lg text-brand-text">
                    Official AI Project Logbook
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans mb-5">
                The full 15-chapter logbook contains all research notes, 4Ws problem scoping canvas, stakeholder interview transcripts, ethics declarations, and meeting minutes.
              </p>

              {/* Dossier Specifications List */}
              <div className="space-y-3 font-sans text-xs">
                <div className="p-3 rounded-xl bg-brand-surface-2/40 border border-brand-border flex items-center justify-between">
                  <span className="text-brand-muted">Subject Code:</span>
                  <span className="font-mono font-bold text-brand-text">843 (Artificial Intelligence)</span>
                </div>
                <div className="p-3 rounded-xl bg-brand-surface-2/40 border border-brand-border flex items-center justify-between">
                  <span className="text-brand-muted">Academic Session:</span>
                  <span className="font-mono font-bold text-brand-text">2026–2027</span>
                </div>
                <div className="p-3 rounded-xl bg-brand-surface-2/40 border border-brand-border flex items-center justify-between">
                  <span className="text-brand-muted">Institution:</span>
                  <span className="font-mono font-bold text-brand-text">Galaxy English Medium School, Diu</span>
                </div>
                <div className="p-3 rounded-xl bg-brand-surface-2/40 border border-brand-border flex items-center justify-between">
                  <span className="text-brand-muted">Supervisor Endorsement:</span>
                  <span className="font-mono font-bold text-brand-safe flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified & Signed
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-brand-border/60 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onOpenLogbook}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-primary text-black font-heading font-bold text-xs sm:text-sm hover:brightness-110 transition-all cursor-pointer shadow-mibi-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Open Full Interactive Logbook</span>
              </button>
            </div>
          </motion.div>

          {/* Video Pitch Showcase Bento (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bento-card p-6 sm:p-7 border border-brand-border bg-brand-surface shadow-mibi-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-brand-primary font-bold uppercase tracking-wider block">
                      OFFICIAL SUBMISSION PITCH
                    </span>
                    <h3 className="font-heading font-bold text-lg text-brand-text">
                      Capstone Video Presentation
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-brand-surface-2 border border-brand-border text-brand-muted">
                  4m 45s Duration
                </span>
              </div>

              {/* Video Player Card / Simulation */}
              <div className="relative rounded-2xl overflow-hidden border border-brand-border bg-black aspect-video flex items-center justify-center mb-5 group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
                
                {/* Background Tech Poster Grid */}
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#2DD4BF_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Center Play Button */}
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="relative z-20 w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-brand-primary text-black flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110 cursor-pointer"
                  aria-label="Play video presentation"
                >
                  <Play className="w-7 h-7 fill-black ml-1" />
                </button>

                {/* Overlay Video Meta */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-xs font-mono text-white/90">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    <span>IBM Platform Pitch Video</span>
                  </div>
                  <span className="text-white/70">Unlisted Submission Stream</span>
                </div>
              </div>

              {/* Video Chapter Timestamps */}
              <div>
                <span className="text-[11px] font-mono text-brand-muted uppercase tracking-wider block mb-2 font-bold">
                  Presentation Agenda & Speaker Breakdown:
                </span>
                <div className="space-y-2">
                  {videoChapters.map((ch, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-brand-surface-2/40 border border-brand-border/60 flex items-center justify-between text-xs font-sans"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-brand-primary font-bold text-[11px] shrink-0">
                          {ch.time}
                        </span>
                        <span className="text-brand-text font-medium">{ch.title}</span>
                      </div>
                      <span className="text-brand-muted text-[11px] font-mono shrink-0 hidden sm:inline">
                        {ch.speaker}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-brand-border/60 flex items-center justify-between text-xs font-mono text-brand-muted">
              <span>Access Credential: CBSE_GALAXY_XII_2026</span>
              <span className="text-brand-primary font-semibold">1080p Full HD</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
