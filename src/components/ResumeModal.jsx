import React, { useEffect } from 'react';
import { X, Printer, Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo, experiences, projects, skillCategories, educationList, certifications } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-fade-in print:p-0 print:bg-white"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-resume-title"
    >
      {/* Backdrop */}
      <div className="fixed inset-0 print:hidden" onClick={onClose} aria-hidden="true" />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto my-auto bg-[#0a0e1c] text-slate-200 border border-white/[0.12] rounded-2xl shadow-2xl z-10 p-6 sm:p-10 space-y-8 print:max-w-none print:max-h-none print:bg-white print:text-black print:border-none print:shadow-none print:p-8">
        
        {/* Top Control Bar (Hidden when printing) */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold">
              Curriculum Vitae • Verified Data
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 hover:text-white border border-white/[0.1] transition-colors cursor-pointer"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Document Content */}
        <div className="space-y-6 print:space-y-4">
          
          {/* Header */}
          <div className="border-b border-white/[0.1] pb-6 print:border-black/20">
            <h1 id="modal-resume-title" className="font-display font-extrabold text-3xl sm:text-4xl text-white print:text-black mb-1">
              {personalInfo.name}
            </h1>
            <p className="font-display text-base font-semibold text-indigo-300 print:text-indigo-800 mb-3">
              {personalInfo.role}
            </p>

            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono text-slate-400 print:text-slate-700">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-400 print:text-black" />
                {personalInfo.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-indigo-400 print:text-black" />
                {personalInfo.phone}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 print:text-black" />
                {personalInfo.location}
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-400 print:text-indigo-800 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 print:text-slate-800 leading-relaxed font-sans">
              {personalInfo.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-400 print:text-indigo-800 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {educationList.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-white print:text-black block">
                      {edu.institution}
                    </span>
                    <span className="text-slate-300 print:text-slate-700">
                      {edu.degree}
                    </span>
                  </div>
                  <div className="text-right sm:text-right font-mono text-xs text-indigo-300 print:text-indigo-900 mt-0.5 sm:mt-0">
                    <span className="font-semibold">{edu.score}</span>
                    <span className="text-slate-500 block text-[11px]">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-400 print:text-indigo-800 mb-3">
              Internship &amp; Industry Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                    <span className="font-bold text-white print:text-black">
                      {exp.company} — <span className="font-semibold text-indigo-300 print:text-indigo-700">{exp.role}</span>
                    </span>
                    <span className="text-xs font-mono text-slate-400 print:text-slate-600">
                      {exp.type}
                    </span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 print:text-slate-700 pl-1">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="leading-relaxed">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-400 print:text-indigo-800 mb-3">
              Technical Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                    <span className="font-bold text-white print:text-black">
                      {proj.title}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 print:text-slate-600">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 print:text-slate-700 leading-relaxed">
                    {proj.description}
                  </p>
                  <p className="text-[11px] font-mono text-indigo-300 print:text-indigo-900">
                    Tech: {proj.techStack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-400 print:text-indigo-800 mb-2">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.category} className="text-slate-300 print:text-slate-800">
                  <span className="font-bold text-white print:text-black font-mono">
                    {cat.category}:{' '}
                  </span>
                  <span>{cat.skills.map((s) => s.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-400 print:text-indigo-800 mb-2">
              Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              {certifications.map((c, i) => (
                <div key={i} className="text-slate-300 print:text-slate-800">
                  • <span className="font-semibold text-white print:text-black">{c.title}</span> — {c.issuer}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/[0.08] print:hidden text-xs font-mono text-slate-500">
          <span>Hariharan A • Developer Portfolio</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors cursor-pointer"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>
  );
}
