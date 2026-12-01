import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, AlertCircle, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';
import ProjectLivePreview from './ProjectLivePreview';
import AnimatedSection from './animations/AnimatedSection';
import MagneticButton from './animations/MagneticButton';
import TechIcon from './TechIcon';

export default function Projects({ onOpenProject, selectedCategory, onSelectCategory }) {
  const [prevCategory, setPrevCategory] = useState(selectedCategory);
  const [activeIndex, setActiveIndex] = useState(() => {
    if (selectedCategory && selectedCategory !== 'All') {
      const idx = projects.findIndex((p) => p.category === selectedCategory);
      return idx !== -1 ? idx : 0;
    }
    return 0;
  });
  const { isDark } = useTheme();

  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  // Adjust activeIndex if selectedCategory changed from parent
  if (selectedCategory !== prevCategory) {
    setPrevCategory(selectedCategory);
    if (selectedCategory && selectedCategory !== 'All') {
      const idx = projects.findIndex((p) => p.category === selectedCategory);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    }
  }

  const activeProject = projects[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  // Keyboard navigation for 3D carousel
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="projects" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-10">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${isDark
              ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
              : 'bg-sky-50 border-sky-200 text-sky-700'
            }`}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 3D Project Stage</span>
          </div>
          <h2 className={`font-display font-extrabold text-3xl sm:text-5xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'
            }`}>
            Featured Engineering Showcase
          </h2>
          <p className={`text-sm sm:text-base mt-3 max-w-xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
            Explore intelligent applications through the interactive 3D showcase. Select any project to inspect live simulations, architecture, and outcomes.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto mt-4 rounded-full" />

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.map((cat) => {
              const isCatActive = (selectedCategory || 'All') === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    if (onSelectCategory) onSelectCategory(cat);
                    if (cat === 'All') {
                      setActiveIndex(0);
                    } else {
                      const idx = projects.findIndex((p) => p.category === cat);
                      if (idx !== -1) setActiveIndex(idx);
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer border ${
                    isCatActive
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                      : isDark
                        ? 'bg-white/[0.04] text-slate-300 border-white/[0.08] hover:border-indigo-400/50'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-700 shadow-2xs'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* 3D CYLINDRICAL CAROUSEL (Inspired by Reference Design) */}
        <AnimatedSection delay={0.15} className="relative w-full max-w-5xl mx-auto h-[260px] sm:h-[300px] flex items-center justify-center select-none perspective-[1200px]">

          {/* Navigation Controls Left / Right */}
          <button
            type="button"
            onClick={handlePrev}
            className={`absolute left-2 sm:left-6 z-30 p-3 rounded-full border shadow-lg transition-all duration-200 cursor-pointer hover:scale-110 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${isDark
                ? 'bg-[#0c1122]/90 border-white/[0.1] text-white hover:bg-indigo-600'
                : 'bg-white/95 border-slate-200 text-slate-800 hover:bg-indigo-600 hover:text-white'
              }`}
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className={`absolute right-2 sm:right-6 z-30 p-3 rounded-full border shadow-lg transition-all duration-200 cursor-pointer hover:scale-110 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${isDark
                ? 'bg-[#0c1122]/90 border-white/[0.1] text-white hover:bg-indigo-600'
                : 'bg-white/95 border-slate-200 text-slate-800 hover:bg-indigo-600 hover:text-white'
              }`}
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* 3D Circular Arc of Project Cards */}
          <div className="relative w-full h-full flex items-center justify-center">
            {projects.map((proj, idx) => {
              let offset = idx - activeIndex;
              if (offset > 2) offset -= projects.length;
              if (offset < -2) offset += projects.length;

              const isCurrent = offset === 0;

              // 3D cylindrical geometry calculation
              const translateX = offset * 180;
              const translateZ = Math.abs(offset) * -110;
              const rotateY = offset * -28;
              const scale = 1 - Math.abs(offset) * 0.12;
              const opacity = Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.28;
              const zIndex = 20 - Math.abs(offset) * 5;

              return (
                <div
                  key={proj.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`absolute w-60 sm:w-72 h-36 sm:h-44 rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-all duration-500 ease-out cursor-pointer ${isCurrent
                      ? isDark
                        ? 'bg-gradient-to-br from-[#121932] to-[#0c1124] border-indigo-400/90 shadow-[0_0_35px_rgba(99,102,241,0.35)] ring-2 ring-indigo-500/40'
                        : 'bg-white border-indigo-500 shadow-[0_15px_35px_-5px_rgba(79,70,229,0.25)] ring-2 ring-indigo-200'
                      : isDark
                        ? 'bg-[#0a0e1c]/80 border-white/[0.08] hover:border-white/[0.2]'
                        : 'bg-white/90 border-slate-200 hover:border-slate-300 shadow-sm'
                    }`}
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className={`px-2 py-0.5 rounded-full border ${isDark ? 'bg-white/[0.04] text-indigo-300 border-white/[0.08]' : 'bg-indigo-50 text-indigo-700 border-indigo-100'
                      }`}>
                      {proj.category}
                    </span>
                    <span className="font-bold text-slate-400">0{idx + 1}</span>
                  </div>

                  <div>
                    <h3 className={`font-display font-bold text-base sm:text-lg line-clamp-1 transition-colors ${isCurrent
                        ? isDark ? 'text-white' : 'text-indigo-900'
                        : isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}>
                      {proj.title}
                    </h3>
                    <p className={`text-xs font-mono line-clamp-1 mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                      {proj.badge}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono border-t pt-2 border-white/[0.06] dark:border-white/[0.06] border-slate-100">
                    <span className="text-slate-500">{proj.statusText}</span>
                    {isCurrent && (
                      <span className="text-indigo-500 font-bold flex items-center gap-1">
                        Active Stage •
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Carousel Indicators / Dots */}
        <div className="flex items-center justify-center gap-2 mb-14">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === idx
                  ? 'w-8 bg-indigo-600 shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                  : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                }`}
              aria-label={`Jump to project ${proj.title}`}
            />
          ))}
        </div>

        {/* LARGE FEATURED SPOTLIGHT STAGE */}
        <AnimatedSection delay={0.25}>
          <div className={`w-full max-w-6xl mx-auto rounded-3xl border shadow-2xl p-6 sm:p-10 transition-all duration-300 ${isDark
              ? 'bg-[#0a0e1c]/90 border-white/[0.1] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7)]'
              : 'bg-white border-slate-200/90 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.08)]'
            }`}>

            {/* Active Project Header Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/[0.08] dark:border-white/[0.08] border-slate-100 mb-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`text-xs font-mono px-3 py-1 rounded-full border font-semibold ${isDark
                      ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                    }`}>
                    {activeProject.category}
                  </span>
                  <span className={`text-xs font-mono px-3 py-1 rounded-full border ${isDark
                      ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
                      : 'bg-sky-50 border-sky-200 text-sky-700 font-medium'
                    }`}>
                    {activeProject.badge}
                  </span>
                </div>

                <h3 className={`font-display font-extrabold text-3xl sm:text-4xl ${isDark ? 'text-white' : 'text-slate-900'
                  }`}>
                  {activeProject.title}
                </h3>
                <p className={`text-sm sm:text-base font-mono mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                  "{activeProject.tagline}"
                </p>
              </div>

              <div className="flex items-center gap-3">
                <MagneticButton strength={0.25}>
                  <button
                    type="button"
                    onClick={() => onOpenProject(activeProject)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-200 cursor-pointer shadow-md"
                  >
                    <span>Full Case Study Architecture</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </MagneticButton>
              </div>
            </div>

            {/* Grid: Left Column = Large Live Preview Stage; Right Column = Technical Stack & Problem */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">

              {/* Left 7 Columns: Large Live Preview Stage */}
              <div className="lg:col-span-7">
                <span className={`text-xs font-mono uppercase tracking-wider block font-semibold mb-2.5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'
                  }`}>
                  Interactive Live Preview &amp; HUD Simulation:
                </span>
                <ProjectLivePreview project={activeProject} />
              </div>

              {/* Right 5 Columns: Problem Statement & Technical Stack */}
              <div className="lg:col-span-5 space-y-6">

                {/* Problem Statement Box */}
                <div className={`p-5 rounded-2xl border space-y-2 ${isDark
                    ? 'bg-rose-500/[0.04] border-rose-500/25'
                    : 'bg-rose-50/70 border-rose-200'
                  }`}>
                  <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 text-xs font-mono font-bold uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Problem Statement:</span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                    {activeProject.problem}
                  </p>
                </div>

                {/* Proposed Solution Box */}
                <div className={`p-5 rounded-2xl border space-y-2 ${isDark
                    ? 'bg-emerald-500/[0.04] border-emerald-500/25'
                    : 'bg-emerald-50/70 border-emerald-200'
                  }`}>
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Engineered Solution:</span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                    {activeProject.solution}
                  </p>
                </div>

                {/* Technical Stack Tags */}
                <div className="space-y-2.5">
                  <span className={`text-xs font-mono uppercase tracking-wider font-semibold block ${isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                    Technical Stack:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border transition-colors ${isDark
                            ? 'bg-white/[0.04] text-slate-200 border-white/[0.08] hover:border-indigo-400/50'
                            : 'bg-slate-100 text-slate-800 border-slate-200 hover:border-indigo-300'
                          }`}
                      >
                        <TechIcon name={tech} className="w-3.5 h-3.5" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>

            {/* OUTCOMES & IMPACT SECTION (4 Prominent Metric Cards) */}
            {activeProject.outcomes && (
              <div className={`pt-6 border-t ${isDark ? 'border-white/[0.08]' : 'border-slate-100'
                }`}>
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span className={`text-xs font-mono uppercase tracking-wider font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-700'
                    }`}>
                    Measurable Outcomes &amp; Engineering Impact:
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {activeProject.outcomes.map((out, oIdx) => (
                    <div
                      key={oIdx}
                      className={`p-4 rounded-xl border transition-all ${isDark
                          ? 'bg-[#080c18] border-white/[0.06] hover:border-emerald-500/30'
                          : 'bg-slate-50 border-slate-200/80 hover:border-emerald-300 shadow-2xs'
                        }`}
                    >
                      <span className="font-display font-extrabold text-2xl text-emerald-500 block mb-1">
                        {out.metric}
                      </span>
                      <h5 className={`font-display font-semibold text-xs mb-1 ${isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                        {out.label}
                      </h5>
                      <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                        {out.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
