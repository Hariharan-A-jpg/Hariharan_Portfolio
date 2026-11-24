import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/themeContext';

// Spider Web SVG Icon
function SpiderWebIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      {/* Radial web spokes */}
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      <line x1="4.93" y1="19.07" x2="19.07" y2="4.93" />
      {/* Concentric spider web arcs */}
      <path d="M7 12a5 5 0 0 1 5-5" />
      <path d="M12 7a5 5 0 0 1 5 5" />
      <path d="M17 12a5 5 0 0 1-5 5" />
      <path d="M12 17a5 5 0 0 1-5-5" />
      <path d="M4 12a8 8 0 0 1 8-8" />
      <path d="M12 4a8 8 0 0 1 8 8" />
      <path d="M20 12a8 8 0 0 1-8 8" />
      <path d="M12 20a8 8 0 0 1-8-8" />
    </svg>
  );
}

export default function SwingTrigger({ onTrigger, isSwinging }) {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <div className="fixed bottom-6 left-6 z-40 select-none">
      <motion.button
        type="button"
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.94 }}
        onClick={onTrigger}
        disabled={isSwinging}
        className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-full border shadow-lg backdrop-blur-md transition-all duration-300 cursor-pointer ${
          isSwinging
            ? 'opacity-80 ring-2 ring-red-500/50 cursor-wait'
            : isDark
              ? 'bg-[#0e1322]/90 border-white/[0.1] hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(220,38,38,0.3)] text-white'
              : 'bg-white/95 border-slate-200 hover:border-red-400 hover:shadow-[0_10px_25px_-5px_rgba(220,38,38,0.25)] text-slate-800'
        }`}
        title="Spider-Man Web Swing Easter Egg"
        aria-label="Trigger Spider-Man 3D Web Swing"
      >
        {/* Web Icon with Red/Blue Accent */}
        <div
          className={`p-1.5 rounded-full border transition-transform duration-300 group-hover:rotate-12 ${
            isSwinging
              ? 'bg-red-500 text-white animate-spin'
              : 'bg-gradient-to-tr from-red-600 to-blue-600 text-white border-white/20'
          }`}
        >
          <SpiderWebIcon className="w-3.5 h-3.5" />
        </div>

        {/* Button Label */}
        <span className="font-mono text-xs font-semibold tracking-wide">
          {isSwinging ? 'Swinging...' : 'Swing!'}
        </span>

        {/* Pulse indicator when idle */}
        {!isSwinging && (
          <span className="relative flex h-2 w-2 mr-0.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
        )}
      </motion.button>
    </div>
  );
}
