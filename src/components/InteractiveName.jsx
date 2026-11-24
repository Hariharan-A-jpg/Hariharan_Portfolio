import React, { useState } from 'react';
import { useTheme } from '../context/themeContext';
import { Sparkles } from 'lucide-react';

export default function InteractiveName() {
  const { isDark } = useTheme();
  const [activeLetter, setActiveLetter] = useState(null);

  const letters = 'HARIHARAN'.split('');

  return (
    <div className="relative inline-block select-none py-1">
      {/* Background ambient text glow */}
      <div className={`absolute -inset-2 rounded-2xl blur-2xl opacity-40 pointer-events-none transition-all duration-500 ${
        activeLetter !== null
          ? isDark
            ? 'bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-600 opacity-60 scale-105'
            : 'bg-gradient-to-r from-indigo-300 via-sky-300 to-purple-300 opacity-50 scale-105'
          : isDark
            ? 'bg-indigo-600/20'
            : 'bg-indigo-400/10'
      }`} />

      {/* Interactive Letters Container */}
      <div className="relative flex flex-wrap items-baseline gap-x-1 sm:gap-x-2 font-display font-black tracking-tight text-5xl sm:text-7xl lg:text-8xl">
        {letters.map((char, index) => {
          const isHovered = activeLetter === index;
          const isAdjacent = activeLetter !== null && Math.abs(activeLetter - index) === 1;

          return (
            <span
              key={index}
              onMouseEnter={() => setActiveLetter(index)}
              onMouseLeave={() => setActiveLetter(null)}
              className={`inline-block transition-all duration-200 cursor-pointer ${
                isHovered
                  ? '-translate-y-3 scale-115 text-indigo-500 drop-shadow-[0_10px_20px_rgba(99,102,241,0.5)]'
                  : isAdjacent
                    ? '-translate-y-1 scale-105 opacity-95'
                    : 'translate-y-0 scale-100 opacity-100'
              } ${
                isDark
                  ? isHovered
                    ? 'text-transparent bg-clip-text bg-gradient-to-t from-cyan-400 via-indigo-300 to-white'
                    : 'text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-indigo-200'
                  : isHovered
                    ? 'text-transparent bg-clip-text bg-gradient-to-t from-indigo-600 via-indigo-500 to-cyan-600'
                    : 'text-transparent bg-clip-text bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-900'
              }`}
            >
              {char}
            </span>
          );
        })}

        {/* Surname "A" with accent ring */}
        <span
          onMouseEnter={() => setActiveLetter(99)}
          onMouseLeave={() => setActiveLetter(null)}
          className={`inline-flex items-center justify-center ml-2 sm:ml-3 text-3xl sm:text-5xl lg:text-6xl font-extrabold transition-all duration-300 cursor-pointer ${
            activeLetter === 99
              ? '-translate-y-2 scale-110 text-cyan-400 rotate-6'
              : 'text-indigo-500'
          }`}
        >
          A.
        </span>
      </div>

      {/* Interactive Micro-hint */}
      <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono text-slate-400 dark:text-slate-500">
        <Sparkles className="w-3 h-3 text-indigo-500 animate-pulse" />
        <span>Hover each letter to interact</span>
      </div>
    </div>
  );
}
