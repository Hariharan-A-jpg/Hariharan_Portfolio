import React, { useEffect } from 'react';
import { X, Printer, Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo, experiences, projects, skillCategories, educationList, certifications } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';

export default function ResumeModal({ isOpen, onClose }) {
  const { isDark } = useTheme();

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md animate-fade-in print:p-0 print:bg-white"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-resume-title"
    >
      {/* Backdrop */}
      <div className="fixed inset-0 print:hidden" onClick={onClose} aria-hidden="true" />

      {/* Modal Container */}
      <div className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto my-auto border rounded-2xl shadow-2xl z-10 p-6 sm:p-10 space-y-8 print:max-w-none print:max-h-none print:bg-white print:text-black print:border-none print:shadow-none print:p-8 ${
        isDark
          ? 'bg-[#0a0e1c] text-slate-200 border-white/[0.12]'
          : 'bg-white text-slate-800 border-slate-200'
      }`}>
        
        {/* Top Control Bar (Hidden when printing) */}
        <div className={`flex items-center justify-between border-b pb-4 print:hidden ${
          isDark ? 'border-white/[0.08]' : 'border-slate-100'
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
              Curriculum Vitae • Verified Data
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-white/[0.06] hover:bg-white/[0.1] text-slate-200 hover:text-white border-white/[0.1]'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border-slate-200'
              }`}
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isDark
                  ? 'bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900'
              }`}
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Document Content */}
        <div className="space-y-6 print:space-y-4">
          
          {/* Header */}
          <div className={`border-b pb-6 print:border-black/20 ${
            isDark ? 'border-white/[0.1]' : 'border-slate-100'
          }`}>
            <h1 id="modal-resume-title" className={`font-display font-extrabold text-3xl sm:text-4xl print:text-black mb-1 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              {personalInfo.name}
            </h1>
            <p className="font-display text-base font-semibold text-indigo-600 dark:text-indigo-300 print:text-indigo-800 mb-3">
              {personalInfo.role}
            </p>

            <div className={`flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono print:text-slate-700 ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-500 print:text-black" />
                {personalInfo.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-indigo-500 print:text-black" />
                {personalInfo.phone}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-500 print:text-black" />
                {personalInfo.location}
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-800 mb-2">
              Professional Summary
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed font-sans print:text-slate-800 ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              {personalInfo.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-800 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {educationList.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                  <div>
                    <span className={`font-bold print:text-black block ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                      {edu.institution}
                    </span>
                    <span className={`print:text-slate-700 ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {edu.degree}
                    </span>
                  </div>
                  <div className="text-right sm:text-right font-mono text-xs text-indigo-600 dark:text-indigo-300 print:text-indigo-900 mt-0.5 sm:mt-0 font-medium">
                    <span>{edu.score}</span>
                    <span className="text-slate-500 block text-[11px] font-normal">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-800 mb-3">
              Internship &amp; Industry Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                    <span className={`font-bold print:text-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {exp.company} — <span className="font-semibold text-indigo-600 dark:text-indigo-300 print:text-indigo-700">{exp.role}</span>
                    </span>
                    <span className="text-xs font-mono text-slate-500 print:text-slate-600">
                      {exp.type}
                    </span>
                  </div>
                  <ul className={`list-disc list-inside space-y-1 text-xs print:text-slate-700 pl-1 ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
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
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-800 mb-3">
              Technical Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                    <span className={`font-bold print:text-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {proj.title}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 print:text-slate-600">
                      {proj.category}
                    </span>
                  </div>
                  <p className={`text-xs print:text-slate-700 leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {proj.description}
                  </p>
                  <p className="text-[11px] font-mono text-indigo-600 dark:text-indigo-300 print:text-indigo-900 font-medium">
                    Tech: {proj.techStack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-800 mb-2">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.category} className={`print:text-slate-800 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <span className={`font-bold font-mono print:text-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {cat.category}:{' '}
                  </span>
                  <span>{cat.skills.map((s) => s.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-800 mb-2">
              Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              {certifications.map((c, i) => (
                <div key={i} className={`print:text-slate-800 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  • <span className={`font-semibold print:text-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{c.title}</span> — {c.issuer}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className={`flex items-center justify-between pt-4 border-t print:hidden text-xs font-mono ${
          isDark ? 'border-white/[0.08] text-slate-500' : 'border-slate-100 text-slate-500'
        }`}>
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
