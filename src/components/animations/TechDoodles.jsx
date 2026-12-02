import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/themeContext';

/**
 * Hand-drawn developer & AI SVG doodles that adapt to Light and Dark themes.
 * Purely decorative (aria-hidden, pointer-events-none) and respects prefers-reduced-motion.
 */
export function HeroDoodles() {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const strokePrimary = isDark ? '#5b94d1' : '#4f46e5';
  const strokeSecondary = isDark ? '#3569A3' : '#0284c7';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0">
      {/* Top-Left Hand-Drawn Code Brackets & Sparkle */}
      <motion.svg
        width="130"
        height="110"
        viewBox="0 0 130 110"
        fill="none"
        className="hidden md:block absolute top-24 left-6 lg:left-12 opacity-35"
        animate={shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M36 22C24 22 24 34 24 44C24 50 18 54 14 55C18 56 24 60 24 66C24 76 24 88 36 88"
          stroke={strokePrimary}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M72 22C84 22 84 34 84 44C84 50 90 54 94 55C90 56 84 60 84 66C84 76 84 88 72 88"
          stroke={strokePrimary}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M58 34L48 76"
          stroke={strokeSecondary}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Tiny 4-point hand-drawn star */}
        <path
          d="M108 24C109 30 112 33 118 34C112 35 109 38 108 44C107 38 104 35 98 34C104 33 107 30 108 24Z"
          stroke={strokeSecondary}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Bottom-Left Dashed Circuit Loop Doodle */}
      <motion.svg
        width="180"
        height="90"
        viewBox="0 0 180 90"
        fill="none"
        className="hidden lg:block absolute bottom-12 left-10 opacity-30"
        animate={shouldReduceMotion ? {} : { x: [0, 6, 0], y: [0, -4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M10 68C38 22 76 82 114 38C132 17 152 24 166 42"
          stroke={strokeSecondary}
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <circle cx="10" cy="68" r="4" stroke={strokePrimary} strokeWidth="2" />
        <circle cx="166" cy="42" r="5" fill={strokePrimary} fillOpacity="0.35" stroke={strokePrimary} strokeWidth="2" />
      </motion.svg>
    </div>
  );
}

export function SectionDoodle({ variant = 'sparkles', className = '' }) {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const strokePrimary = isDark ? '#5b94d1' : '#4f46e5';
  const strokeSecondary = isDark ? '#3569A3' : '#0284c7';

  if (variant === 'orbit-loop') {
    return (
      <motion.svg
        aria-hidden="true"
        width="110"
        height="110"
        viewBox="0 0 110 110"
        fill="none"
        className={`pointer-events-none select-none opacity-30 ${className}`}
        animate={shouldReduceMotion ? {} : { rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse
          cx="55"
          cy="55"
          rx="42"
          ry="18"
          transform="rotate(-24 55 55)"
          stroke={strokePrimary}
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        <ellipse
          cx="55"
          cy="55"
          rx="42"
          ry="18"
          transform="rotate(28 55 55)"
          stroke={strokeSecondary}
          strokeWidth="2"
        />
        <circle cx="55" cy="55" r="5" fill={strokePrimary} fillOpacity="0.4" stroke={strokePrimary} strokeWidth="2" />
      </motion.svg>
    );
  }

  if (variant === 'arrow-cta') {
    return (
      <motion.svg
        aria-hidden="true"
        width="120"
        height="72"
        viewBox="0 0 120 72"
        fill="none"
        className={`pointer-events-none select-none opacity-45 ${className}`}
        animate={shouldReduceMotion ? {} : { y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M14 14C34 46 68 56 102 36"
          stroke={strokePrimary}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        <path
          d="M92 30L105 35L97 47"
          stroke={strokeSecondary}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    );
  }

  if (variant === 'terminal') {
    return (
      <motion.svg
        aria-hidden="true"
        width="96"
        height="84"
        viewBox="0 0 96 84"
        fill="none"
        className={`pointer-events-none select-none opacity-30 ${className}`}
        animate={shouldReduceMotion ? {} : { y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect
          x="10"
          y="14"
          width="76"
          height="56"
          rx="12"
          stroke={strokePrimary}
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d="M26 36L38 44L26 52"
          stroke={strokeSecondary}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M46 52H64"
          stroke={strokePrimary}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </motion.svg>
    );
  }

  // Default: 'sparkles'
  return (
    <motion.svg
      aria-hidden="true"
      width="88"
      height="88"
      viewBox="0 0 88 88"
      fill="none"
      className={`pointer-events-none select-none opacity-35 ${className}`}
      animate={shouldReduceMotion ? {} : { scale: [1, 1.06, 1], rotate: [0, 4, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M34 14C36 27 41 32 54 34C41 36 36 41 34 54C32 41 27 36 14 34C27 32 32 27 34 14Z"
        stroke={strokePrimary}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M68 48C69 55 72 58 79 59C72 60 69 63 68 70C67 63 64 60 57 59C64 58 67 55 68 48Z"
        stroke={strokeSecondary}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="68" r="3" fill={strokeSecondary} fillOpacity="0.45" />
    </motion.svg>
  );
}
