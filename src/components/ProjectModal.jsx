import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Cpu, AlertCircle, Sparkles } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export default function ProjectModal({ project, onClose }) {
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      {/* Backdrop click closer */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto my-auto bg-[#0a0e1c] border border-white/[0.12] rounded-2xl shadow-2xl z-10 text-left p-6 sm:p-8 space-y-8">
        
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">
                {project.category}
              </span>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">
                {project.badge}
              </span>
            </div>
            <h2 id="modal-project-title" className="font-display font-bold text-2xl sm:text-3xl text-white">
              {project.title}
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              {project.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-slate-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Overview */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Project Overview</span>
          </h3>
          <p className="text-slate-300 text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Problem Statement vs Proposed Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="p-5 rounded-xl bg-rose-500/[0.04] border border-rose-500/20 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-semibold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              <span>Problem Statement</span>
            </span>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-5 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/20 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Proposed Solution</span>
            </span>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Main Features */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Key Engineering Features</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature, fIdx) => (
              <div
                key={fIdx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]"
              >
                <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2 shrink-0" />
                <span className="text-sm text-slate-300 leading-relaxed">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture & Workflow Diagram */}
        {project.architecture && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                <span>System Architecture &amp; Workflow: {project.architecture.type}</span>
              </h3>
            </div>

            <div className="p-5 rounded-xl bg-black/40 border border-white/[0.08] space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
                {project.architecture.steps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="relative p-3.5 rounded-xl bg-[#101528] border border-white/[0.08] flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-mono font-bold text-indigo-400 block mb-1">
                        0{sIdx + 1}. STEP
                      </span>
                      <h4 className="font-display font-semibold text-xs sm:text-sm text-white mb-1.5">
                        {step.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>

                    {sIdx < project.architecture.steps.length - 1 && (
                      <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-indigo-500/80">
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
          <div className="p-4 sm:p-5 rounded-xl bg-indigo-500/[0.05] border border-indigo-500/20 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-300 font-semibold block">
              Engineering Challenges &amp; Technical Learnings:
            </span>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {project.challenges}
            </p>
          </div>
        )}

        {/* Technology Stack */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
            Technology Stack:
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/[0.04] text-slate-200 border border-white/[0.08]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer & Link Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Status: {project.statusText}</span>
          </div>

          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            ) : (
              <span className="text-xs font-mono text-slate-400 italic">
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
