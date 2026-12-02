import React from 'react';
import { useTheme } from '../context/themeContext';
import TechIcon from './TechIcon';

const CORE_TECHS = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Python',
  'Flask',
  'Java',
  'C++',
  'Flutter',
  'Dart',
  'PostgreSQL',
  'MySQL',
  'AWS',
  'OpenCV',
  'Tailwind CSS',
  'Vercel',
];

export default function TechMarquee() {
  const { isDark } = useTheme();
  const items = [...CORE_TECHS, ...CORE_TECHS];

  return (
    <div
      aria-label="Core Technology Stack"
      className={`relative w-full overflow-hidden py-5 border-y transition-colors ${
        isDark
          ? 'border-white/[0.06] bg-[#070806]/70'
          : 'border-slate-200/80 bg-white/75'
      }`}
    >
      {/* Edge fade masks */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r ${
          isDark ? 'from-[#050605] to-transparent' : 'from-[#f8fafc] to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l ${
          isDark ? 'from-[#050605] to-transparent' : 'from-[#f8fafc] to-transparent'
        }`}
      />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4">
        {items.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border shrink-0 transition-colors ${
              isDark
                ? 'bg-white/[0.03] border-white/[0.07] text-slate-300'
                : 'bg-white border-slate-200/90 text-slate-700 shadow-2xs'
            }`}
          >
            <TechIcon name={tech} className="w-4 h-4" />
            <span className="font-mono text-xs font-medium">{tech}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
