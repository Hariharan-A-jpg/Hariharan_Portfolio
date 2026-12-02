import React, { useState } from 'react';
import { ArrowDown, FileText, Copy, Check, Mail, MapPin, Briefcase } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';
import HeroVisual from './HeroVisual';
import InteractiveName from './InteractiveName';
import MagneticButton from './animations/MagneticButton';

export default function Hero({ onOpenResume, onSelectCategory }) {
  const [copied, setCopied] = useState(false);
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleExploreClick = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex flex-col justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background light orbs */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blur-[120px] pointer-events-none -z-10 ${isDark
        ? 'bg-gradient-to-tr from-indigo-600/20 via-blue-600/15 to-transparent'
        : 'bg-gradient-to-tr from-indigo-200/40 via-blue-100/30 to-transparent'
        }`} />
      <div className={`absolute top-1/3 right-10 w-[350px] h-[350px] blur-[100px] pointer-events-none -z-10 ${isDark ? 'bg-cyan-500/10' : 'bg-sky-200/40'
        }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-left space-y-6"
          >

            {/* Status, Freelance Availability & Location Pills */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border backdrop-blur-md shadow-sm ${isDark
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-emerald-50/90 border-emerald-200 text-emerald-800'
                }`}>
                <span className="relative flex h-2 w-2">
                  {!shouldReduceMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono font-semibold">
                  Available for Freelance Projects
                </span>
              </div>

              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border backdrop-blur-md shadow-sm ${isDark
                ? 'bg-white/[0.04] border-white/[0.08]'
                : 'bg-white/90 border-slate-200 text-slate-700'
                }`}>
                <span className={`text-xs font-mono ${isDark ? 'text-slate-300' : 'text-slate-700 font-medium'}`}>
                  {personalInfo.subRole}
                </span>
                <span className={isDark ? 'text-slate-600' : 'text-slate-400'}>•</span>
                <span className={`inline-flex items-center gap-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                  {personalInfo.location}
                </span>
              </div>
            </motion.div>

            {/* Interactive & Attractive Name Treatment for HARIHARAN */}
            <div className="space-y-1">
              <span className={`font-mono text-xs sm:text-sm uppercase tracking-widest block font-semibold ${isDark ? 'text-indigo-400' : 'text-indigo-600'
                }`}>
                Software Engineer
              </span>

              {/* Interactive Name Component */}
              <InteractiveName />

              {/* Main Positioning Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className={`px-3 py-1 rounded-md border font-mono text-xs sm:text-sm font-semibold shadow-xs ${isDark
                  ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-300'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  }`}>
                  Full-Stack Developer
                </span>
                <span className={isDark ? 'text-slate-500 hidden sm:inline' : 'text-slate-400 hidden sm:inline'}>|</span>
                <span className={`px-3 py-1 rounded-md border font-mono text-xs sm:text-sm font-semibold shadow-xs ${isDark
                  ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
                  : 'bg-sky-50 border-sky-200 text-sky-700'
                  }`}>
                  AI/ML Engineer
                </span>
              </div>
            </div>

            {/* Headline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className={`font-display text-2xl sm:text-3xl font-semibold leading-snug ${isDark ? 'text-slate-100' : 'text-slate-900'
                }`}
            >
              "{personalInfo.headline}"
            </motion.p>

            {/* Concise Freelance & Engineering introduction */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className={`text-sm sm:text-base leading-relaxed max-w-2xl ${isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
            >
              I&apos;m currently open to freelance projects, collaborations, and exciting opportunities.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MagneticButton strength={0.2}>
                <a
                  href="#projects"
                  onClick={handleExploreClick}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm cursor-pointer border ${isDark
                    ? 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border-emerald-500/35'
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-300'
                    }`}
                >
                  <Briefcase className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Hire Me</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm cursor-pointer border ${isDark
                    ? 'text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.12]'
                    : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border-slate-300'
                    }`}
                >
                  <FileText className="w-4 h-4 text-indigo-500" />
                  <span>View Resume</span>
                </button>
              </MagneticButton>
            </motion.div>

            {/* Recruiter Email / Contact Shortcut */}
            <div className={`pt-3 border-t flex flex-wrap items-center gap-3 text-xs ${isDark ? 'border-white/[0.08]' : 'border-slate-200'
              }`}>
              <span className={`font-mono ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                Quick Connect:
              </span>

              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border shadow-sm ${isDark
                ? 'bg-white/[0.03] border-white/[0.07]'
                : 'bg-white border-slate-200 text-slate-800'
                }`}>
                <Mail className="w-3.5 h-3.5 text-indigo-500" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className={`transition-colors font-mono font-medium ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-indigo-600'
                    }`}
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`ml-1 p-1 rounded transition-colors cursor-pointer ${isDark
                    ? 'hover:bg-white/[0.08] text-slate-400 hover:text-indigo-300'
                    : 'hover:bg-slate-100 text-slate-500 hover:text-indigo-600'
                    }`}
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {copied && (
                <span className="text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-medium animate-fade-in">
                  ✓ Email copied to clipboard!
                </span>
              )}
            </div>

          </motion.div>

          {/* Right Column: Hero Visual with Hariharan's Portrait & Orbital System */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <HeroVisual
              onSelectCapability={(cap) => {
                const projectsSection = document.getElementById('projects');
                if (projectsSection) {
                  if (onSelectCategory) {
                    if (cap === 'Full-Stack') onSelectCategory('Full-Stack & Web');
                    if (cap === 'AI/ML') onSelectCategory('AI & Machine Learning');
                    if (cap === 'Agentic') onSelectCategory('Agentic Systems');
                  }
                  projectsSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
