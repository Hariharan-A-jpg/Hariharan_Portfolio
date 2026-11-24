import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, BookOpen } from 'lucide-react';
import { educationList, certifications } from '../data/portfolioData';

export default function EducationCerts() {
  return (
    <section id="education" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic &amp; Professional Growth</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Education &amp; Certifications
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Academic degree, high school qualifications, and industry-recognized certifications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Education Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  Academic Journey
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Engineering degree &amp; secondary education
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {educationList.map((edu, idx) => (
                <div
                  key={idx}
                  className="relative p-6 rounded-2xl bg-[#0c1020]/70 border border-white/[0.08] hover:border-indigo-500/30 transition-all duration-300 shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                      {edu.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-lg text-white mb-1">
                    {edu.institution}
                  </h4>

                  <p className="text-sm font-semibold text-indigo-300 mb-3">
                    {edu.degree}
                  </p>

                  <div className="p-3 rounded-xl bg-black/30 border border-white/[0.05] mb-3">
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {edu.score}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed font-sans mb-3">
                    {edu.description}
                  </p>

                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Industry Certifications */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  Industry Certifications
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Cloud, AI, Design &amp; Software Engineering
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#0c1020]/70 border border-white/[0.08] hover:border-emerald-500/40 transition-all duration-300 shadow-md group"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center font-display font-bold text-xs text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
                        {cert.issuer}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-base text-white group-hover:text-emerald-300 transition-colors">
                          {cert.title}
                        </h4>
                        <span className="text-xs font-mono text-slate-400">
                          Issued by {cert.issuer}
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 shrink-0">
                      {cert.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed font-sans pt-2 border-t border-white/[0.04]">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
