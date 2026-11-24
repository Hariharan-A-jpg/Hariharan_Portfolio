import React, { useState } from 'react';
import { ArrowDown, FileText, Copy, Check, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';
import HeroVisual from './HeroVisual';

export default function Hero({ onOpenResume, onSelectCategory }) {
  const [copied, setCopied] = useState(false);
  const { isDark } = useTheme();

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
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blur-[120px] pointer-events-none -z-10 ${
        isDark
          ? 'bg-gradient-to-tr from-indigo-600/20 via-blue-600/15 to-transparent'
          : 'bg-gradient-to-tr from-indigo-200/40 via-blue-100/30 to-transparent'
      }`} />
      <div className={`absolute top-1/3 right-10 w-[350px] h-[350px] blur-[100px] pointer-events-none -z-10 ${
        isDark ? 'bg-cyan-500/10' : 'bg-sky-200/40'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Status & Location Pill */}
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md shadow-sm ${
              isDark
                ? 'bg-white/[0.04] border-white/[0.08]'
                : 'bg-white/90 border-slate-200 text-slate-700'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className={`text-xs font-mono ${isDark ? 'text-slate-300' : 'text-slate-700 font-medium'}`}>
                {personalInfo.subRole}
              </span>
              <span className={isDark ? 'text-slate-600' : 'text-slate-400'}>•</span>
              <span className={`inline-flex items-center gap-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <MapPin className="w-3 h-3 text-indigo-500" />
                {personalInfo.location}
              </span>
            </div>

            {/* Name with memorable visual treatment */}
            <div className="space-y-2">
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight">
                <span className={`font-light block text-lg sm:text-xl font-mono tracking-widest uppercase mb-1 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  Hello, I'm
                </span>
                <span className={`bg-gradient-to-r bg-clip-text text-transparent ${
                  isDark
                    ? 'from-white via-slate-100 to-indigo-200'
                    : 'from-slate-950 via-indigo-950 to-indigo-800'
                }`}>
                  {personalInfo.name}
                </span>
              </h1>

              {/* Main Positioning */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className={`px-3 py-1 rounded-md border font-mono text-xs sm:text-sm font-semibold ${
                  isDark
                    ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-300'
                    : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                }`}>
                  Full-Stack Developer
                </span>
                <span className={isDark ? 'text-slate-500 hidden sm:inline' : 'text-slate-400 hidden sm:inline'}>|</span>
                <span className={`px-3 py-1 rounded-md border font-mono text-xs sm:text-sm font-semibold ${
                  isDark
                    ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
                    : 'bg-sky-50 border-sky-200 text-sky-700'
                }`}>
                  AI/ML Engineer
                </span>
              </div>
            </div>

            {/* Headline */}
            <p className={`font-display text-2xl sm:text-3xl font-semibold leading-snug ${
              isDark ? 'text-slate-100' : 'text-slate-900'
            }`}>
              "{personalInfo.headline}"
            </p>

            {/* Concise Resume-based introduction */}
            <p className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Computer Science undergraduate at{' '}
              <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                Sri Eshwar College of Engineering
              </span>. 
              Hands-on experience architecting full-stack MERN applications, assisting with AWS cloud deployments, and designing autonomous agentic AI systems.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                onClick={handleExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm cursor-pointer border ${
                  isDark
                    ? 'text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.12]'
                    : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border-slate-300'
                }`}
              >
                <FileText className="w-4 h-4 text-indigo-500" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Recruiter Email / Contact Shortcut */}
            <div className={`pt-3 border-t flex flex-wrap items-center gap-3 text-xs ${
              isDark ? 'border-white/[0.08]' : 'border-slate-200'
            }`}>
              <span className={`font-mono ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                Quick Connect:
              </span>
              
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border shadow-sm ${
                isDark
                  ? 'bg-white/[0.03] border-white/[0.07]'
                  : 'bg-white border-slate-200 text-slate-800'
              }`}>
                <Mail className="w-3.5 h-3.5 text-indigo-500" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className={`transition-colors font-mono font-medium ${
                    isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-indigo-600'
                  }`}
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`ml-1 p-1 rounded transition-colors cursor-pointer ${
                    isDark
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

          </div>

          {/* Right Column: Hero Visual */}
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
