import React from 'react';
import AnimatedSection from '../animations/AnimatedSection';

/**
 * Reusable Editorial Section Header
 * Standardizes section eyebrows, display titles, subtitles, and hairline dividers.
 */
export default function SectionHeader({
  eyebrow,
  icon: Icon,
  title,
  subtitle,
  align = 'center',
  accentClass = 'bg-indigo-50 border-indigo-200/80 text-indigo-700',
}) {
  const isCentered = align === 'center';

  return (
    <AnimatedSection
      className={`${isCentered ? 'text-center mx-auto' : 'text-left'} max-w-3xl mb-14`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest mb-4 border font-medium ${accentClass}`}
        >
          {Icon && <Icon className="w-3.5 h-3.5" />}
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight text-slate-900 leading-[1.15]">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base text-slate-600 mt-3.5 leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}

      <div
        className={`w-12 h-0.5 bg-gradient-to-r from-indigo-600 to-sky-500 mt-5 rounded-full ${
          isCentered ? 'mx-auto' : ''
        }`}
      />
    </AnimatedSection>
  );
}
