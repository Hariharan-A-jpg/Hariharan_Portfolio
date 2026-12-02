import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/themeContext';

/**
 * 2D Self-Drawing Hand-Drawn Squiggle Underline for section headings.
 */
export function DoodleUnderline({ className = '' }) {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const strokePrimary = isDark ? '#5b94d1' : '#4f46e5';
  const strokeSecondary = isDark ? '#3569A3' : '#0284c7';

  return (
    <div aria-hidden="true" className={`flex justify-center mt-3 pointer-events-none select-none ${className}`}>
      <svg width="112" height="14" viewBox="0 0 112 14" fill="none">
        <motion.path
          d="M4 9C22 3 38 12 56 6C74 1 90 11 108 5"
          stroke={strokePrimary}
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M28 12C44 9 68 10 86 9"
          stroke={strokeSecondary}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="4 4"
          initial={shouldReduceMotion ? { opacity: 0.8 } : { opacity: 0, pathLength: 0 }}
          whileInView={{ opacity: 0.8, pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
      </svg>
    </div>
  );
}

/**
 * Hand-drawn developer & AI 2D vector doodles that adapt to Light and Dark themes.
 * Purely decorative (aria-hidden, pointer-events-none) and respects prefers-reduced-motion.
 */
export function HeroDoodles() {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const strokePrimary = isDark ? '#5b94d1' : '#4f46e5';
  const strokeSecondary = isDark ? '#3569A3' : '#0284c7';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0">
      {/* Top-Left 2D Self-Drawing Code Brackets & Sparkle */}
      <motion.svg
        width="130"
        height="110"
        viewBox="0 0 130 110"
        fill="none"
        className="hidden md:block absolute top-24 left-6 lg:left-12 opacity-40"
        animate={shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.path
          d="M36 22C24 22 24 34 24 44C24 50 18 54 14 55C18 56 24 60 24 66C24 76 24 88 36 88"
          stroke={strokePrimary}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? {} : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
        <motion.path
          d="M72 22C84 22 84 34 84 44C84 50 90 54 94 55C90 56 84 60 84 66C84 76 84 88 72 88"
          stroke={strokePrimary}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? {} : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: 'easeOut' }}
        />
        <motion.path
          d="M58 34L48 76"
          stroke={strokeSecondary}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? {} : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        />
        <motion.path
          d="M108 24C109 30 112 33 118 34C112 35 109 38 108 44C107 38 104 35 98 34C104 33 107 30 108 24Z"
          stroke={strokeSecondary}
          strokeWidth="1.8"
          strokeLinejoin="round"
          animate={shouldReduceMotion ? {} : { scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '108px 34px' }}
        />
      </motion.svg>

      {/* Bottom-Left 2D Dashed Circuit Loop Doodle */}
      <motion.svg
        width="180"
        height="90"
        viewBox="0 0 180 90"
        fill="none"
        className="hidden lg:block absolute bottom-12 left-10 opacity-35"
        animate={shouldReduceMotion ? {} : { x: [0, 6, 0], y: [0, -4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.path
          d="M10 68C38 22 76 82 114 38C132 17 152 24 166 42"
          stroke={strokeSecondary}
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          initial={shouldReduceMotion ? {} : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        />
        <circle cx="10" cy="68" r="4" stroke={strokePrimary} strokeWidth="2" />
        <motion.circle
          cx="166"
          cy="42"
          r="5"
          fill={strokePrimary}
          fillOpacity="0.35"
          stroke={strokePrimary}
          strokeWidth="2"
          animate={shouldReduceMotion ? {} : { scale: [1, 1.3, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{ transformOrigin: '166px 42px' }}
        />
      </motion.svg>
    </div>
  );
}

export function SectionDoodle({ variant = 'sparkles', className = '' }) {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const strokePrimary = isDark ? '#5b94d1' : '#4f46e5';
  const strokeSecondary = isDark ? '#3569A3' : '#0284c7';
  const fillSoft = isDark ? 'rgba(53, 105, 163, 0.14)' : 'rgba(79, 70, 229, 0.08)';

  if (variant === 'code-window') {
    return (
      <motion.svg
        aria-hidden="true"
        width="112"
        height="86"
        viewBox="0 0 112 86"
        fill="none"
        className={`pointer-events-none select-none opacity-45 ${className}`}
        initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.85, rotate: -4 }}
        whileInView={{ opacity: 0.45, scale: 1, rotate: -2 }}
        viewport={{ once: true }}
        animate={shouldReduceMotion ? {} : { y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="8" y="10" width="96" height="66" rx="12" fill={fillSoft} stroke={strokePrimary} strokeWidth="2" />
        <line x1="8" y1="26" x2="104" y2="26" stroke={strokePrimary} strokeWidth="1.8" />
        <circle cx="20" cy="18" r="2.5" fill="#ef4444" />
        <circle cx="29" cy="18" r="2.5" fill="#f59e0b" />
        <circle cx="38" cy="18" r="2.5" fill="#10b981" />
        {/* Animated 2D code bars */}
        <motion.rect
          x="18"
          y="36"
          width="42"
          height="5"
          rx="2.5"
          fill={strokePrimary}
          animate={shouldReduceMotion ? {} : { width: [26, 46, 26] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.rect
          x="18"
          y="47"
          width="64"
          height="5"
          rx="2.5"
          fill={strokeSecondary}
          animate={shouldReduceMotion ? {} : { width: [52, 70, 52] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect x="18" y="58" width="32" height="5" rx="2.5" fill={strokePrimary} fillOpacity="0.6" />
        {/* 2D Blinking Cursor */}
        <motion.rect
          x="55"
          y="57"
          width="6"
          height="7"
          rx="1.5"
          fill={strokeSecondary}
          animate={shouldReduceMotion ? {} : { opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </motion.svg>
    );
  }

  if (variant === 'paper-plane') {
    return (
      <motion.svg
        aria-hidden="true"
        width="124"
        height="88"
        viewBox="0 0 124 88"
        fill="none"
        className={`pointer-events-none select-none opacity-45 ${className}`}
        animate={shouldReduceMotion ? {} : { x: [0, 6, 0], y: [0, -6, 0], rotate: [-2, 3, -2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.path
          d="M10 72C32 68 48 54 60 44"
          stroke={strokeSecondary}
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? {} : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        />
        <path
          d="M54 38L108 18L84 64L68 48L54 38Z"
          fill={fillSoft}
          stroke={strokePrimary}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M108 18L68 48V62L78 52" stroke={strokeSecondary} strokeWidth="2" strokeLinejoin="round" />
      </motion.svg>
    );
  }

  if (variant === 'orbit-loop') {
    return (
      <motion.svg
        aria-hidden="true"
        width="110"
        height="110"
        viewBox="0 0 110 110"
        fill="none"
        className={`pointer-events-none select-none opacity-35 ${className}`}
        animate={shouldReduceMotion ? {} : { rotate: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.ellipse
          cx="55"
          cy="55"
          rx="42"
          ry="18"
          transform="rotate(-24 55 55)"
          stroke={strokePrimary}
          strokeWidth="2"
          strokeDasharray="5 5"
          initial={shouldReduceMotion ? {} : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
        />
        <motion.ellipse
          cx="55"
          cy="55"
          rx="42"
          ry="18"
          transform="rotate(28 55 55)"
          stroke={strokeSecondary}
          strokeWidth="2"
          initial={shouldReduceMotion ? {} : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.2 }}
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
        <motion.path
          d="M14 14C34 46 68 56 102 36"
          stroke={strokePrimary}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="4 4"
          initial={shouldReduceMotion ? {} : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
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
        className={`pointer-events-none select-none opacity-35 ${className}`}
        animate={shouldReduceMotion ? {} : { y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect
          x="10"
          y="14"
          width="76"
          height="56"
          rx="12"
          fill={fillSoft}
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
        <motion.path
          d="M46 52H64"
          stroke={strokePrimary}
          strokeWidth="2.4"
          strokeLinecap="round"
          animate={shouldReduceMotion ? {} : { opacity: [1, 0.25, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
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
      className={`pointer-events-none select-none opacity-40 ${className}`}
      animate={shouldReduceMotion ? {} : { scale: [1, 1.06, 1], rotate: [0, 4, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.path
        d="M34 14C36 27 41 32 54 34C41 36 36 41 34 54C32 41 27 36 14 34C27 32 32 27 34 14Z"
        fill={fillSoft}
        stroke={strokePrimary}
        strokeWidth="2"
        strokeLinejoin="round"
        initial={shouldReduceMotion ? {} : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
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
