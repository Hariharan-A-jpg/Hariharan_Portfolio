import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, CheckCircle2, Sparkles } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';
import AnimatedSection from './animations/AnimatedSection';
import TechIcon from './TechIcon';

export default function Experience() {
  const [selectedExp, setSelectedExp] = useState(experiences[0].id);
  const { isDark } = useTheme();

  return (
    <section id="experience" className={`py-20 lg:py-28 relative transition-colors ${
      isDark ? 'bg-[#06080d]/60' : 'bg-slate-100/40'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${
            isDark
              ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
              : 'bg-blue-50 border-blue-200 text-blue-700'
          }`}>
            <Building2 className="w-3.5 h-3.5" />
            <span>Work &amp; Applied Projects</span>
          </div>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Industry Experience
          </h2>
          <p className={`text-sm sm:text-base mt-3 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Hands-on full-stack development, AWS cloud infrastructure assistance, and autonomous agent systems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </AnimatedSection>

        {/* Experience Cards / Timeline */}
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp, idx) => {
            const isSelected = selectedExp === exp.id;
            const isEduCentro = exp.id === 'educentro';

            return (
              <AnimatedSection
                key={exp.id}
                delay={idx * 0.15}
              >
                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  onClick={() => setSelectedExp(exp.id)}
                  className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? isDark
                        ? 'bg-gradient-to-br from-[#0f1426] to-[#0a0e1c] border-indigo-500/40 shadow-[0_10px_35px_-10px_rgba(99,102,241,0.25)]'
                        : 'bg-white border-indigo-200/90 shadow-[0_10px_30px_-5px_rgba(79,70,229,0.1)]'
                      : isDark
                        ? 'bg-[#0a0d18]/70 border-white/[0.07] hover:border-white/[0.15] hover:bg-[#0c1020]'
                        : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white shadow-sm'
                  }`}
                >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl border ${
                      isEduCentro
                        ? isDark
                          ? 'bg-blue-500/10 border-blue-500/25 text-blue-400'
                          : 'bg-blue-50 border-blue-200 text-blue-600'
                        : isDark
                          ? 'bg-purple-500/10 border-purple-500/25 text-purple-400'
                          : 'bg-purple-50 border-purple-200 text-purple-600'
                    }`}>
                      {isEduCentro ? <Building2 className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className={`font-display font-bold text-xl sm:text-2xl ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                          {exp.company}
                        </h3>
                        <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                          isEduCentro
                            ? isDark
                              ? 'bg-blue-500/15 border-blue-500/30 text-blue-300'
                              : 'bg-blue-50 border-blue-200 text-blue-700 font-medium'
                            : isDark
                              ? 'bg-purple-500/15 border-purple-500/30 text-purple-300'
                              : 'bg-purple-50 border-purple-200 text-purple-700 font-medium'
                        }`}>
                          {exp.badge}
                        </span>
                      </div>
                      <p className={`text-sm font-semibold font-mono ${
                        isDark ? 'text-indigo-300' : 'text-indigo-600'
                      }`}>
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className={`flex items-center gap-2 text-xs font-mono ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    <span className={`px-2.5 py-1 rounded border ${
                      isDark
                        ? 'bg-white/[0.04] border-white/[0.08]'
                        : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}>
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className={`text-sm sm:text-base leading-relaxed mb-6 font-sans ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  {exp.summary}
                </p>

                {/* Detailed Highlights */}
                <div className={`space-y-3 mb-6 p-4 sm:p-5 rounded-xl border ${
                  isDark
                    ? 'bg-black/20 border-white/[0.04]'
                    : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className={`text-[11px] font-mono uppercase tracking-wider block mb-2 font-semibold ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    Key Contributions &amp; Scope:
                  </span>
                  {exp.highlights.map((point, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isEduCentro
                          ? isDark ? 'text-blue-400' : 'text-blue-600'
                          : isDark ? 'text-purple-400' : 'text-purple-600'
                      }`} />
                      <span className={`text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}>
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className={`flex flex-wrap items-center gap-2 pt-2 border-t ${
                  isDark ? 'border-white/[0.06]' : 'border-slate-100'
                }`}>
                  <span className={`text-xs font-mono mr-2 ${
                    isDark ? 'text-slate-500' : 'text-slate-500'
                  }`}>
                    Technologies:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md border transition-colors ${
                        isDark
                          ? 'bg-white/[0.04] text-slate-300 border-white/[0.07] hover:border-white/[0.2]'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <TechIcon name={tech} className="w-3.5 h-3.5" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

      </div>
    </section>
  );
}
