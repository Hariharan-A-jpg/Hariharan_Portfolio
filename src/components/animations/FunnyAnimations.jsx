import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/themeContext';

const DEV_QUIPS = [
  'Works on my machine! 👍',
  '99% Caffeine, 1% Semicolons',
  'git push --force (just kidding)',
  'Deploying on Friday... brave!',
  'Powered by Chai & Curiosity',
];

/**
 * Interactive 2D Steaming Coffee Mug that cycles funny developer quips when clicked.
 */
export function FunnyCoffeeMug() {
  const [quipIdx, setQuipIdx] = useState(0);
  const [isBouncing, setIsBouncing] = useState(false);
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const handleClick = () => {
    setQuipIdx((prev) => (prev + 1) % DEV_QUIPS.length);
    setIsBouncing(true);
    setTimeout(() => setIsBouncing(false), 450);
  };

  const strokeColor = isDark ? '#8abae8' : '#4f46e5';

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border text-[11px] font-mono transition-all cursor-pointer ${
        isDark
          ? 'bg-[#172B35]/80 border-[#3569A3]/30 text-slate-300 hover:border-[#3569A3]'
          : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 shadow-2xs'
      }`}
      title="Click for dev wisdom"
    >
      {/* 2D Animated Steaming Mug */}
      <motion.svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        animate={
          isBouncing && !shouldReduceMotion
            ? { rotate: [0, -14, 14, -8, 0], scale: [1, 1.2, 1] }
            : {}
        }
        transition={{ duration: 0.45 }}
      >
        {/* Rising wavy 2D steam lines */}
        <motion.path
          d="M8 5C8 3.5 9.5 3.5 9.5 2"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={shouldReduceMotion ? {} : { y: [0, -2, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M12.5 5C12.5 3.5 14 3.5 14 2"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={shouldReduceMotion ? {} : { y: [0, -2.5, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.1, repeat: Infinity, delay: 0.4, ease: 'easeInOut' }}
        />
        {/* Cup body & handle */}
        <path
          d="M5 9H16V16C16 18.76 13.76 21 11 21H10C7.24 21 5 18.76 5 16V9Z"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M16 10.5H18C19.38 10.5 20.5 11.62 20.5 13C20.5 14.38 19.38 15.5 18 15.5H16"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </motion.svg>

      <AnimatePresence mode="wait">
        <motion.span
          key={quipIdx}
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? {} : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="whitespace-nowrap"
        >
          {DEV_QUIPS[quipIdx]}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/**
 * Squishable 2D Cartoon Bug Sticker:
 * Wiggles playfully, and when clicked squishes into "Not a bug, it's a feature!"
 */
export function FunnyBugSticker() {
  const [squished, setSquished] = useState(false);
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const handleSquish = () => {
    if (squished) return;
    setSquished(true);
    setTimeout(() => setSquished(false), 2400);
  };

  return (
    <button
      type="button"
      onClick={handleSquish}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-mono transition-all cursor-pointer ${
        squished
          ? isDark
            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
            : 'bg-emerald-50 border-emerald-300 text-emerald-800'
          : isDark
            ? 'bg-[#172B35]/80 border-[#3569A3]/30 text-slate-300 hover:border-amber-400/60'
            : 'bg-white border-slate-200 text-slate-600 hover:border-amber-400 shadow-2xs'
      }`}
      title="Click to squish the bug"
    >
      <motion.svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        animate={
          squished
            ? { scaleY: 0.45, scaleX: 1.35 }
            : shouldReduceMotion
              ? {}
              : { rotate: [-6, 6, -6], y: [0, -1.5, 0] }
        }
        transition={
          squished
            ? { type: 'spring', stiffness: 500, damping: 18 }
            : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Cute 2D cartoon bug */}
        <circle cx="12" cy="14" r="5" fill={squished ? '#10b981' : '#f59e0b'} fillOpacity="0.25" stroke={squished ? '#10b981' : '#f59e0b'} strokeWidth="1.8" />
        <path d="M12 9V19" stroke={squished ? '#10b981' : '#f59e0b'} strokeWidth="1.5" />
        {/* Wiggly antennae */}
        <path d="M10 9.5L8 6.5M14 9.5L16 6.5" stroke={squished ? '#10b981' : '#f59e0b'} strokeWidth="1.6" strokeLinecap="round" />
        {/* Tiny legs */}
        <path d="M7 13L4.5 12M7 16L4.5 17M17 13L19.5 12M17 16L19.5 17" stroke={squished ? '#10b981' : '#f59e0b'} strokeWidth="1.5" strokeLinecap="round" />
      </motion.svg>

      <span>{squished ? "Not a bug, it's a feature! ✨" : 'Squish bug'}</span>
    </button>
  );
}
