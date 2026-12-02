import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin, BookOpen, Trophy } from 'lucide-react';
import { educationList, certifications } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';
import AnimatedSection from './animations/AnimatedSection';

export default function EducationCerts() {
  const { isDark } = useTheme();

  return (
    <section id="education" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${
            isDark
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              : 'bg-emerald-50 border-emerald-200 text-emerald-700'
          }`}>
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic &amp; Professional Growth</span>
          </div>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Education &amp; Certifications
          </h2>
          <p className={`text-sm sm:text-base mt-3 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </AnimatedSection>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Education Timeline */}
          <AnimatedSection delay={0.15} className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2.5 rounded-xl border ${
                isDark
                  ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                  : 'bg-indigo-50 border-indigo-100 text-indigo-600'
              }`}>
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`font-display font-bold text-xl ${
                  isDark ? 'text-white' : 'text-slate-1000'
                }`}>
                  Academic Journey
                </h3>
                <p className={`text-xs font-mono ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>
                 
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {educationList.map((edu, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className={`relative p-6 rounded-2xl border transition-all duration-300 ${
                    isDark
                      ? 'bg-[#0c1020]/70 border-white/[0.08] hover:border-indigo-500/30 shadow-lg'
                      : 'bg-white border-slate-200/90 hover:border-indigo-300 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                      isDark
                        ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                        : 'bg-indigo-50 text-indigo-700 border-indigo-200 font-medium'
                    }`}>
                      {edu.badge}
                    </span>
                    <span className={`text-xs font-mono flex items-center gap-1 ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                      {edu.period}
                    </span>
                  </div>

                  <h4 className={`font-display font-bold text-lg mb-1 ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}>
                    {edu.institution}
                  </h4>

                  <p className={`text-sm font-semibold mb-3 ${
                    isDark ? 'text-indigo-300' : 'text-indigo-600'
                  }`}>
                    {edu.degree}
                  </p>

                  <div className={`p-3 rounded-xl border mb-3 ${
                    isDark
                      ? 'bg-black/30 border-white/[0.05]'
                      : 'bg-slate-50 border-slate-200/80'
                  }`}>
                    <span className={`text-xs font-mono font-bold ${
                      isDark ? 'text-emerald-400' : 'text-emerald-700'
                    }`}>
                      {edu.score}
                    </span>
                  </div>

                  <p className={`text-xs leading-relaxed font-sans mb-3 ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {edu.description}
                  </p>

                  <div className={`flex items-center gap-1 text-[11px] font-mono ${
                    isDark ? 'text-slate-500' : 'text-slate-500'
                  }`}>
                    <MapPin className="w-3 h-3 text-indigo-500" />
                    <span>{edu.location}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* Right: Industry Certifications */}
          <AnimatedSection delay={0.25} className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2.5 rounded-xl border ${
                isDark
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  : 'bg-emerald-50 border-emerald-100 text-emerald-600'
              }`}>
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`font-display font-bold text-xl ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  Industry Certifications
                </h3>
                <p className={`text-xs font-mono ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className={`p-5 rounded-2xl border transition-all duration-300 group ${
                    isDark
                      ? 'bg-[#0c1020]/70 border-white/[0.08] hover:border-emerald-500/40 shadow-md'
                      : 'bg-white border-slate-200/90 hover:border-emerald-300 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center font-display font-bold text-xs transition-colors ${
                        isDark
                          ? 'bg-white/[0.04] border-white/[0.08] text-emerald-400 group-hover:bg-emerald-500/10'
                          : 'bg-emerald-50 border-emerald-100 text-emerald-700 group-hover:bg-emerald-100'
                      }`}>
                        {cert.issuer}
                      </div>
                      <div>
                        <h4 className={`font-display font-bold text-base transition-colors ${
                          isDark
                            ? 'text-white group-hover:text-emerald-300'
                            : 'text-slate-900 group-hover:text-emerald-700'
                        }`}>
                          {cert.title}
                        </h4>
                        <span className={`text-xs font-mono ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                          Issued by {cert.issuer}
                        </span>
                      </div>
                    </div>

                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border shrink-0 ${
                      isDark
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200 font-medium'
                    }`}>
                      {cert.badge}
                    </span>
                  </div>

                  <p className={`text-xs leading-relaxed font-sans pt-2 border-t ${
                    isDark ? 'border-white/[0.04] text-slate-400' : 'border-slate-100 text-slate-600'
                  }`}>
                    {cert.description}
                  </p>
                </motion.div>
              ))}
            </div>

          </AnimatedSection>

        </div>

        {/* Verified Achievement Spotlight */}
        <AnimatedSection delay={0.3} className="mt-10">
          <div className={`p-6 sm:p-7 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
            isDark
              ? 'bg-gradient-to-r from-amber-500/10 via-[#0c1020] to-indigo-500/10 border-amber-500/30 shadow-lg'
              : 'bg-gradient-to-r from-amber-50/90 via-white to-indigo-50/70 border-amber-200/90 shadow-sm'
          }`}>
            <div className="flex items-start sm:items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${
                isDark
                  ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                  : 'bg-amber-100/80 border-amber-300 text-amber-700'
              }`}>
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border font-semibold ${
                    isDark
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      : 'bg-amber-100 text-amber-800 border-amber-300'
                  }`}>
                    First Prize Award
                  </span>
                  <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    RVS Technical Campus
                  </span>
                </div>
                <h4 className={`font-display font-bold text-base sm:text-lg ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  Technical Project Symposium — Seamless Attendance Using AI
                </h4>
                <p className={`text-xs sm:text-sm mt-0.5 ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  Awarded 1st Prize for real-time edge face-recognition attendance automation on Raspberry Pi hardware.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
