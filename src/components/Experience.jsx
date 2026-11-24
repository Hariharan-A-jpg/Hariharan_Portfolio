import React, { useState } from 'react';
import { Building2, CheckCircle2, Sparkles } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  const [selectedExp, setSelectedExp] = useState(experiences[0].id);

  return (
    <section id="experience" className="py-20 lg:py-28 relative bg-[#06080d]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Building2 className="w-3.5 h-3.5" />
            <span>Work &amp; Applied Projects</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Industry Experience
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Hands-on full-stack development, AWS cloud infrastructure assistance, and autonomous agent systems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Experience Cards / Timeline */}
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp) => {
            const isSelected = selectedExp === exp.id;
            const isEduCentro = exp.id === 'educentro';

            return (
              <div
                key={exp.id}
                onClick={() => setSelectedExp(exp.id)}
                className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#0f1426] to-[#0a0e1c] border-indigo-500/40 shadow-[0_10px_35px_-10px_rgba(99,102,241,0.25)]'
                    : 'bg-[#0a0d18]/70 border-white/[0.07] hover:border-white/[0.15] hover:bg-[#0c1020]'
                }`}
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl border ${
                      isEduCentro
                        ? 'bg-blue-500/10 border-blue-500/25 text-blue-400'
                        : 'bg-purple-500/10 border-purple-500/25 text-purple-400'
                    }`}>
                      {isEduCentro ? <Building2 className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                          {exp.company}
                        </h3>
                        <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                          isEduCentro
                            ? 'bg-blue-500/15 border-blue-500/30 text-blue-300'
                            : 'bg-purple-500/15 border-purple-500/30 text-purple-300'
                        }`}>
                          {exp.badge}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-indigo-300 font-mono">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.08]">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  {exp.summary}
                </p>

                {/* Detailed Highlights */}
                <div className="space-y-3 mb-6 bg-black/20 p-4 sm:p-5 rounded-xl border border-white/[0.04]">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2">
                    Key Contributions &amp; Scope:
                  </span>
                  {exp.highlights.map((point, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isEduCentro ? 'text-blue-400' : 'text-purple-400'
                      }`} />
                      <span className="text-sm text-slate-300 leading-relaxed">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.06]">
                  <span className="text-xs font-mono text-slate-500 mr-2">Technologies:</span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-slate-300 border border-white/[0.07] hover:border-white/[0.2] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
