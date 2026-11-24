import React, { useState } from 'react';
import { ArrowDown, FileText, Copy, Check, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import HeroVisual from './HeroVisual';

export default function Hero({ onOpenResume, onSelectCategory }) {
  const [copied, setCopied] = useState(false);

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
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-indigo-600/20 via-blue-600/15 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Status & Location Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono text-slate-300">
                {personalInfo.subRole}
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <MapPin className="w-3 h-3 text-indigo-400" />
                {personalInfo.location}
              </span>
            </div>

            {/* Name with memorable visual treatment */}
            <div className="space-y-2">
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white">
                <span className="text-slate-400 font-light block text-lg sm:text-xl font-mono tracking-widest uppercase mb-1">
                  Hello, I'm
                </span>
                <span className="bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>

              {/* Main Positioning */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-mono text-xs sm:text-sm font-semibold">
                  Full-Stack Developer
                </span>
                <span className="text-slate-500 hidden sm:inline">|</span>
                <span className="px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-mono text-xs sm:text-sm font-semibold">
                  AI/ML Engineer
                </span>
              </div>
            </div>

            {/* Headline */}
            <p className="font-display text-2xl sm:text-3xl font-semibold text-slate-100 leading-snug">
              "{personalInfo.headline}"
            </p>

            {/* Concise Resume-based introduction */}
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl">
              Computer Science undergraduate at{' '}
              <span className="text-slate-200 font-medium">Sri Eshwar College of Engineering</span>. 
              Hands-on experience architecting full-stack MERN applications, assisting with AWS cloud deployments, and designing autonomous agentic AI systems.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                onClick={handleExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-blue-600 hover:from-indigo-600 hover:to-blue-700 shadow-[0_0_25px_rgba(99,102,241,0.35)] hover:shadow-[0_0_35px_rgba(99,102,241,0.5)] transition-all duration-300 group cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] hover:border-white/[0.25] transition-all duration-200 shadow-sm cursor-pointer"
              >
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Recruiter Email / Contact Shortcut */}
            <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-3 text-xs">
              <span className="text-slate-500 font-mono">Quick Connect:</span>
              
              <div className="inline-flex items-center gap-2 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.07]">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-slate-300 hover:text-white transition-colors font-mono"
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="ml-1 p-1 hover:bg-white/[0.08] rounded text-slate-400 hover:text-indigo-300 transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {copied && (
                <span className="text-emerald-400 font-mono text-[11px] animate-fade-in">
                  Email copied to clipboard!
                </span>
              )}
            </div>

          </div>

          {/* Right Column: Original Interactive Hero Visual */}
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
