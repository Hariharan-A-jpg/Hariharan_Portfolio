import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/themeContext';
import { Sparkles } from 'lucide-react';

export default function InteractiveName() {
  const { isDark } = useTheme();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative inline-block select-none py-2">
      {/* Background ambient text glow */}
      <div
        className={`absolute -inset-2 rounded-2xl blur-2xl pointer-events-none transition-all duration-500 ${
          isHovered
            ? isDark
              ? 'bg-gradient-to-r from-[#204A7A] via-[#3569A3] to-[#5b94d1] opacity-55 scale-105'
              : 'bg-gradient-to-r from-indigo-300 via-sky-300 to-purple-300 opacity-50 scale-105'
            : isDark
              ? 'bg-[#204A7A]/25 opacity-40'
              : 'bg-indigo-400/10 opacity-40'
        }`}
      />

      {/* Calligraphic Script Name */}
      <motion.h1
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -3, scale: 1.02 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 font-script font-normal tracking-normal leading-[1.15] text-6xl sm:text-8xl lg:text-[6.25rem] pr-4 cursor-pointer"
      >
        <span
          className={`inline-block px-1 py-1 transition-all duration-300 ${
            isDark
              ? isHovered
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#b7d6f5] via-white to-[#8abae8] drop-shadow-[0_6px_22px_rgba(53,105,163,0.45)]'
                : 'text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-[#b7d6f5]'
              : isHovered
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 via-indigo-500 to-sky-600 drop-shadow-[0_6px_18px_rgba(79,70,229,0.25)]'
                : 'text-transparent bg-clip-text bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-900'
          }`}
        >
          Hariharan
        </span>

        <span
          className={`inline-block px-1 py-1 transition-all duration-300 ${
            isDark
              ? isHovered
                ? 'text-[#8abae8] rotate-3'
                : 'text-[#5b94d1]'
              : isHovered
                ? 'text-sky-600 rotate-3'
                : 'text-indigo-600'
          }`}
        >
          A.
        </span>
      </motion.h1>

      {/* Interactive Micro-hint */}
      <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono text-slate-400 dark:text-slate-500">
        <Sparkles className="w-3 h-3 text-indigo-500 animate-pulse" />
      </div>
    </div>
  );
}
