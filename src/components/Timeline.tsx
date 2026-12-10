import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Flag, Users, Clock, Video, Play } from 'lucide-react';
import { PROJECT_DATA, TimelinePhase, MeetingRecord } from '../content/projectData';
import { PlaceholderBlock } from './PlaceholderBlock';

export const Timeline: React.FC = () => {
  const [expandedPhaseId, setExpandedPhaseId] = useState<number | null>(4); // Prototyping expanded by default

  return (
    <section id="timeline" className="py-14 md:py-20 border-t border-brand-border/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Motion Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-brand-primary/10 text-brand-primary border border-brand-primary/30 mb-3 shadow-sm">
            <Calendar className="w-3.5 h-3.5" />
            <span>13 · TIMELINE & MILESTONES</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            The road from idea to IBM submission.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Structured roadmap following CBSE AI capstone milestones from late September through the final December 19, 2026 platform submission.
          </p>
        </motion.div>

        {/* 8 Timeline Phases */}
        <div className="relative max-w-4xl mx-auto mb-12">
          {/* Vertical central connector line */}
          <div className="absolute left-6 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-primary via-brand-primary-2 to-brand-safe -translate-x-1/2 opacity-70" />

          <div className="space-y-6">
            {PROJECT_DATA.timeline.map((phase: TimelinePhase, idx: number) => {
              const isEven = idx % 2 === 0;
              const isFinal = phase.id === 8;
              const isExpanded = expandedPhaseId === phase.id;

              return (
                <div
                  key={phase.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Phase Node Dot with Pulse */}
                  <div
                    className={`absolute left-6 sm:left-1/2 -translate-x-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                      isFinal
                        ? 'bg-brand-safe text-white shadow-glow-safe ring-4 ring-brand-safe/20'
                        : 'bg-brand-surface border-2 border-brand-primary text-brand-primary shadow-glow-teal'
                    }`}
                  >
                    {isFinal ? <Flag className="w-4 h-4" /> : `0${phase.id}`}
                  </div>

                  {/* Phase Card with Directional Slide In */}
                  <div className={`w-full sm:w-[calc(50%-2rem)] pl-14 sm:pl-0 ${isEven ? 'sm:pr-4' : 'sm:pl-4'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 25 : -25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ y: -4, scale: 1.015 }}
                      onClick={() => setExpandedPhaseId(isExpanded ? null : phase.id)}
                      className={`bento-card p-6 border transition-all cursor-pointer shadow-mibi-sm ${
                        isFinal
                          ? 'border-brand-safe/50 bg-gradient-to-br from-brand-surface to-brand-safe/10 shadow-glow-safe'
                          : 'border-brand-border hover:border-brand-primary/40'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-mono font-bold text-brand-primary">
                          Phase 0{phase.id}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-brand-muted">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Planned: {phase.plannedDates}</span>
                        </div>
                      </div>

                      <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text mb-2">
                        {phase.phase}
                      </h3>

                      <p className="text-xs text-brand-muted leading-relaxed font-sans mb-3">
                        {phase.description}
                      </p>

                      <div className="pt-3 border-t border-brand-border/60 flex items-center justify-between text-[11px] font-mono text-brand-muted">
                        <span>Lead: <strong className="text-brand-text">{phase.ownerRole}</strong></span>
                        <span>{phase.hours} Planned Hrs</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Meetings Logged (Meeting 2 & 3 - Exact Logbook Source with Motion Reveal) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bento-card p-6 sm:p-7 border border-brand-border mb-10 shadow-mibi-sm"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-2xl bg-brand-primary/10 text-brand-primary">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text">
                Team Logbook Meeting Minutes
              </h3>
              <p className="text-xs font-mono text-brand-muted">
                Official records preserved from project journal
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROJECT_DATA.meetings.map((meeting: MeetingRecord) => (
              <div key={meeting.number} className="p-5 rounded-2xl bg-brand-surface-2/40 border border-brand-border flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-brand-primary">
                      Meeting #{meeting.number}
                    </span>
                    <span className="text-xs font-mono text-brand-muted">
                      Date: {meeting.date}
                    </span>
                  </div>

                  <h4 className="font-heading font-semibold text-base text-brand-text mb-3">
                    Topic: {meeting.topic}
                  </h4>

                  <ul className="space-y-1.5 mb-4">
                    {meeting.agenda.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-brand-muted font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-brand-border/60 text-xs font-mono text-brand-muted">
                  Action: <span className="text-brand-text font-medium">{meeting.assignedTask}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Video Pitch Presentation Showcase (Produced by Solanki Rutvik Anilkumar with Motion Reveal) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bento-card p-6 sm:p-8 border border-brand-border mb-10 bg-brand-surface shadow-mibi-sm"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 pb-5 border-b border-brand-border/60">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-primary/10 text-brand-primary border border-brand-primary/30 mb-2">
                <Video className="w-3.5 h-3.5" />
                <span>CAPSTONE VIDEO PITCH · IBM PLATFORM</span>
              </div>
              <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-text">
                Video Presentation & Live Demonstration
              </h3>
              <p className="text-xs font-mono text-brand-muted mt-1">
                Filmed & Edited by Solanki Rutvik Anilkumar (Video Producer) · Runtime: 4m 45s
              </p>
            </div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://youtu.be/GalaxyDiu-MaskZone-AI-Pitch"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-2xl btn-primary text-xs font-semibold flex items-center gap-2 shadow-mibi-sm"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Watch Video Pitch</span>
            </motion.a>
          </div>

          {/* Interactive Player Mock / Chapter Breakdown */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
            {/* Visual Thumbnail */}
            <div className="relative aspect-video rounded-2xl bg-black overflow-hidden border border-brand-border group flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-surface via-transparent to-brand-primary/20 opacity-80" />
              <div className="text-center p-4 z-10">
                <div className="w-12 h-12 rounded-full bg-brand-primary/20 border border-brand-primary flex items-center justify-center mx-auto mb-2 text-brand-primary group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
                <span className="font-heading font-bold text-xs text-brand-text block">
                  Face Mask Detection System
                </span>
                <span className="text-[10px] font-mono text-brand-muted">
                  Galaxy School · Diu
                </span>
              </div>
              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                04:45
              </div>
            </div>

            {/* Presentation Chapters */}
            <div className="md:col-span-2 space-y-1.5 text-xs font-mono">
              <span className="text-brand-muted uppercase text-[10px] font-bold block mb-1">
                Submission Chapters & Spokespeople:
              </span>
              <div className="p-2.5 rounded-xl bg-brand-surface-2/40 border border-brand-border flex items-center justify-between">
                <span className="text-brand-text">0:00 · Problem Scoping & Empathy Research</span>
                <span className="text-brand-primary">Bariya Khrushit Rajesh</span>
              </div>
              <div className="p-2.5 rounded-xl bg-brand-surface-2/40 border border-brand-border flex items-center justify-between">
                <span className="text-brand-text">1:15 · Ethical Dataset & Bias Audit</span>
                <span className="text-brand-primary">Jaimik Vimal Bamaniya</span>
              </div>
              <div className="p-2.5 rounded-xl bg-brand-surface-2/40 border border-brand-border flex items-center justify-between">
                <span className="text-brand-text">2:30 · Live In-Browser Prototype Demo</span>
                <span className="text-brand-primary">Prince Rahul Solanki</span>
              </div>
              <div className="p-2.5 rounded-xl bg-brand-surface-2/40 border border-brand-border flex items-center justify-between">
                <span className="text-brand-text">3:45 · Testing Feedback Grid & Logbook</span>
                <span className="text-brand-primary">Manthan Nitinkumar Siddhpura</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Structured Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-4xl mx-auto"
        >
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.videoUrlPassword.key}
            label={PROJECT_DATA.placeholders.videoUrlPassword.label}
            docRef={PROJECT_DATA.placeholders.videoUrlPassword.docRef}
            hint={PROJECT_DATA.placeholders.videoUrlPassword.hint}
            defaultText={PROJECT_DATA.placeholders.videoUrlPassword.defaultText}
          />
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.communicationsPlan.key}
            label={PROJECT_DATA.placeholders.communicationsPlan.label}
            docRef={PROJECT_DATA.placeholders.communicationsPlan.docRef}
            hint={PROJECT_DATA.placeholders.communicationsPlan.hint}
            defaultText={PROJECT_DATA.placeholders.communicationsPlan.defaultText}
          />
        </motion.div>

      </div>
    </section>
  );
};
