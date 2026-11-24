import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './PortfolioPreloader.css';

const LETTERS = ['H', 'A', 'R', 'I', 'H', 'A', 'R', 'A', 'N'];

export default function PortfolioPreloader({ onFinish }) {
  const [isVisible, setIsVisible] = useState(() => {
    // Check if user already saw the intro or prefers reduced motion
    if (typeof window !== 'undefined') {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      if (window.sessionStorage) {
        return !sessionStorage.getItem('portfolio_intro_seen');
      }
    }
    return true;
  });

  const [progress, setProgress] = useState(0);

  // Complete preloader and release scroll
  const handleComplete = useCallback(() => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.setItem('portfolio_intro_seen', 'true');
    }
    setIsVisible(false);
    if (onFinish) onFinish();
  }, [onFinish]);

  // Lock body scroll while intro is visible
  useEffect(() => {
    if (!isVisible) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    // Smooth progress counter from 0 to 100 in ~1400ms
    const startTime = performance.now();
    const duration = 1400; // 1.4s total animation

    let animationFrameId;

    const updateProgress = (currentTime) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easedProgress = Math.floor((1 - Math.pow(1 - rawProgress, 3)) * 100);

      setProgress(easedProgress);

      if (rawProgress < 1) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        // Short pause at 100% before curtain lifts
        setTimeout(() => {
          handleComplete();
        }, 220);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    // Hard safety timeout: Never leave user stuck
    const safetyTimer = setTimeout(() => {
      handleComplete();
    }, 2200);

    // Keyboard shortcut: Press Escape to skip intro
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(safetyTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isVisible, handleComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-preloader-curtain"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.85,
              ease: [0.76, 0, 0.24, 1], // Luxury curtain lift easing
            },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-12 overflow-hidden bg-[#06080f] text-slate-100 select-none preloader-overlay"
          aria-label="Website Loading Intro"
        >
          {/* Ambient Radial Glow & Subtle Grid Background */}
          <div className="absolute inset-0 preloader-glow pointer-events-none" />
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

          {/* ================= TOP HEADER BAR ================= */}
          <div className="relative z-10 flex items-center justify-between w-full">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2.5"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-display font-bold text-xs tracking-wider shadow-md shadow-indigo-500/30">
                HA
              </div>
              <span className="font-mono text-xs text-slate-400 hidden sm:inline">
                Portfolio Experience • 2026
              </span>
            </motion.div>

            {/* Skip Intro Button */}
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              onClick={handleComplete}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.1] text-xs font-mono text-slate-300 hover:text-white transition-all cursor-pointer backdrop-blur-md"
              title="Skip intro animation"
            >
              <span>Skip</span>
              <span className="text-[10px] text-slate-500 hidden sm:inline">[ESC]</span>
              <ArrowRight className="w-3 h-3 text-indigo-400" />
            </motion.button>
          </div>

          {/* ================= CENTER NAME REVEAL STAGE ================= */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
            {/* Minimal Subtitle Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 font-mono text-[11px] sm:text-xs uppercase tracking-widest mb-4 sm:mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span>Full-Stack Developer &amp; AI/ML Engineer</span>
            </motion.div>

            {/* Staggered Letter-by-Letter Reveal for HARIHARAN */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-3 md:gap-4 overflow-hidden py-2">
              {LETTERS.map((letter, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: 60, opacity: 0, rotateX: 60 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.15 + idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display font-black text-4xl sm:text-7xl md:text-8xl tracking-tight text-white drop-shadow-[0_0_35px_rgba(85,64,255,0.35)]"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Subtle Glowing Accent Bar */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-24 sm:w-36 h-1 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 mt-4 sm:mt-6"
            />
          </div>

          {/* ================= BOTTOM PROGRESS & COUNTER ================= */}
          <div className="relative z-10 w-full flex flex-col sm:flex-row items-end sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-2 text-xs font-mono text-slate-400"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>INITIALIZING SYSTEM</span>
            </motion.div>

            {/* Middle Progress Bar */}
            <div className="w-full sm:max-w-md mx-auto h-1.5 bg-white/[0.06] rounded-full overflow-hidden border border-white/[0.08]">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.05 }}
              />
            </div>

            {/* Numerical 0 - 100% Counter */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-mono font-bold text-2xl sm:text-4xl text-white tracking-tight"
            >
              <span className="text-indigo-400">{progress < 10 ? `0${progress}` : progress}</span>
              <span className="text-xs text-slate-400 ml-1 font-normal">%</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
