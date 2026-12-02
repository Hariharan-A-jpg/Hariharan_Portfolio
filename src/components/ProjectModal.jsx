import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Cpu, AlertCircle, Sparkles } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { useTheme } from '../context/themeContext';
import TechIcon from './TechIcon';

export default function ProjectModal({ project, onClose }) {
  const { isDark } = useTheme();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      {/* Backdrop click closer */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Card */}
      <div className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto my-auto border rounded-2xl shadow-2xl z-10 text-left p-6 sm:p-8 space-y-8 ${
        isDark
          ? 'bg-[#172B35] border-white/[0.12] text-slate-200'
          : 'bg-white border-slate-200 text-slate-800'
      }`}>
        
        {/* Top Bar */}
        <div className={`flex items-start justify-between gap-4 border-b pb-5 ${
          isDark ? 'border-white/[0.08]' : 'border-slate-100'
        }`}>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${
                isDark
                  ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700 font-medium'
              }`}>
                {project.category}
              </span>
              <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${
                isDark
                  ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
                  : 'bg-sky-50 border-sky-200 text-sky-700 font-medium'
              }`}>
                {project.badge}
              </span>
            </div>
            <h2 id="modal-project-title" className={`font-display font-bold text-2xl sm:text-3xl ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              {project.title}
            </h2>
            <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {project.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.08] text-slate-400 hover:text-white'
                : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Overview */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Project Overview</span>
          </h3>
          <p className={`text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            {project.description}
          </p>
        </div>

        {/* Problem Statement vs Proposed Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className={`p-5 rounded-xl border space-y-2 ${
            isDark
              ? 'bg-rose-500/[0.04] border-rose-500/20'
              : 'bg-rose-50/70 border-rose-200'
          }`}>
            <span className="text-xs font-mono uppercase tracking-wider text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              <span>Problem Statement</span>
            </span>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {project.problem}
            </p>
          </div>

          <div className={`p-5 rounded-xl border space-y-2 ${
            isDark
              ? 'bg-emerald-500/[0.04] border-emerald-500/20'
              : 'bg-emerald-50/70 border-emerald-200'
          }`}>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Proposed Solution</span>
            </span>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {project.solution}
            </p>
          </div>
        </div>

        {/* Main Features */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Key Engineering Features</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature, fIdx) => (
              <div
                key={fIdx}
                className={`flex items-start gap-3 p-3.5 rounded-xl border ${
                  isDark
                    ? 'bg-white/[0.02] border-white/[0.06]'
                    : 'bg-slate-50 border-slate-200/80 shadow-xs'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                <span className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture & Workflow Diagram */}
        {project.architecture && (
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>System Architecture &amp; Workflow: {project.architecture.type}</span>
            </h3>

            <div className={`p-5 rounded-xl border space-y-4 ${
              isDark ? 'bg-black/40 border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
                {project.architecture.steps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className={`relative p-3.5 rounded-xl border flex flex-col justify-between ${
                      isDark
                        ? 'bg-[#1C3A51] border-white/[0.08]'
                        : 'bg-white border-slate-200 shadow-xs'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 block mb-1">
                        0{sIdx + 1}. STEP
                      </span>
                      <h4 className={`font-display font-semibold text-xs sm:text-sm mb-1.5 ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}>
                        {step.title}
                      </h4>
                      <p className={`text-[11px] leading-relaxed ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        {step.detail}
                      </p>
                    </div>

                    {sIdx < project.architecture.steps.length - 1 && (
                      <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-indigo-500">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Challenges and Learnings */}
        {project.challenges && (
          <div className={`p-4 sm:p-5 rounded-xl border space-y-2 ${
            isDark
              ? 'bg-indigo-500/[0.05] border-indigo-500/20'
              : 'bg-indigo-50/60 border-indigo-200'
          }`}>
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-700 dark:text-indigo-300 font-semibold block">
              Engineering Challenges &amp; Technical Learnings:
            </span>
            <p className={`text-sm leading-relaxed font-sans ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {project.challenges}
            </p>
          </div>
        )}

        {/* Technology Stack */}
        <div className="space-y-3">
          <h3 className={`text-xs font-mono uppercase tracking-wider font-semibold ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}>
            Technology Stack:
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border ${
                  isDark
                    ? 'bg-white/[0.04] text-slate-200 border-white/[0.08]'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <TechIcon name={tech} className="w-3.5 h-3.5" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Footer & Link Actions */}
        <div className={`flex flex-wrap items-center justify-between gap-4 pt-4 border-t ${
          isDark ? 'border-white/[0.08]' : 'border-slate-100'
        }`}>
          <div className={`flex items-center gap-2 text-xs font-mono ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Status: {project.statusText}</span>
          </div>

          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  isDark
                    ? 'text-white bg-white/[0.08] hover:bg-white/[0.14] border-white/[0.12]'
                    : 'text-slate-800 bg-slate-100 hover:bg-slate-200 border-slate-300'
                }`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            ) : (
              <span className={`text-xs font-mono italic ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Code &amp; Architecture walkthrough available upon request
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Close Case Study
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
