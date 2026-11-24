import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import './PortfolioPreloader.css';

const SCENES = [
  {
    id: 'question',
    label: '01 / QUESTION',
    text: 'Ever wondered what makes great software?',
    duration: 2500,
  },
  {
    id: 'reality',
    label: '02 / REALITY',
    text: "It's not always what you see.",
    duration: 2400,
  },
  {
    id: 'philosophy',
    label: '03 / PHILOSOPHY',
    text: 'Good backends are boring on purpose.',
    highlight: 'boring on purpose.',
    isMajor: true,
    duration: 3300,
  },
  {
    id: 'explanation',
    label: '04 / PRINCIPLE',
    text: 'Because reliability is more impressive than complexity.',
    duration: 2700,
  },
  {
    id: 'identity',
    label: '05 / IDENTITY',
    text: "I'm Hariharan.",
    followUp: 'A developer who loves building intelligent systems and meaningful digital experiences.',
    roleBadge: 'Full-Stack Developer | AI/ML Engineer',
    duration: 3200,
  },
  {
    id: 'welcome',
    label: '06 / INITIATE',
    text: 'Welcome to my world.',
    isFinal: true,
    duration: 2000,
  },
];

export default function PortfolioPreloader({ onFinish }) {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      if (window.sessionStorage) {
        return !sessionStorage.getItem('portfolio_cinematic_seen');
      }
    }
    return true;
  });

  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const containerRef = useRef(null);
  const timerRef = useRef(null);

  // Complete preloader and release scroll
  const handleComplete = useCallback(() => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.setItem('portfolio_cinematic_seen', 'true');
    }
    setIsVisible(false);
    if (onFinish) onFinish();
  }, [onFinish]);

  // Advance to next scene or complete if on final scene
  const advanceScene = useCallback(() => {
    setCurrentSceneIdx((prev) => {
      if (prev >= SCENES.length - 1) {
        handleComplete();
        return prev;
      }
      return prev + 1;
    });
  }, [handleComplete]);

  // Lock body scroll while cinematic is playing
  useEffect(() => {
    if (!isVisible) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const currentScene = SCENES[currentSceneIdx];

    // Automatically transition to next scene after the scene's reading duration
    timerRef.current = setTimeout(() => {
      advanceScene();
    }, currentScene.duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.body.style.overflow = '';
    };
  }, [isVisible, currentSceneIdx, advanceScene]);

  // Keyboard accessibility: Space / Enter / ArrowRight to advance, Escape to skip
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleComplete();
      } else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        advanceScene();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, handleComplete, advanceScene]);

  // Mouse move handler for ambient cursor spotlight
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty('--mouse-x', `${x}px`);
    containerRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const activeScene = SCENES[currentSceneIdx];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={containerRef}
          key="cinematic-dialogue-overlay"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.95,
              ease: [0.76, 0, 0.24, 1], // Cinematic curtain reveal easing
            },
          }}
          onMouseMove={handleMouseMove}
          onClick={advanceScene}
          className="fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-12 overflow-hidden cinematic-overlay text-slate-100 select-none cursor-pointer"
          aria-label="Cinematic Philosophy Intro"
        >
          {/* Ambient Cursor Spotlight & Vignette */}
          <div className="absolute inset-0 cinematic-spotlight pointer-events-none" />
          <div className="absolute inset-0 cinematic-vignette pointer-events-none" />
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

          {/* ================= TOP HEADER BAR ================= */}
          <div className="relative z-10 flex items-center justify-between w-full">
            {/* Branding & Scene Label */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600/90 text-white font-display font-bold text-xs tracking-wider border border-indigo-400/30 shadow-md shadow-indigo-500/20">
                HA
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] sm:text-xs text-indigo-400 font-semibold tracking-wider">
                  {activeScene.label}
                </span>
                <span className="text-slate-600 hidden sm:inline">•</span>
                <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
                  Engineering Philosophy
                </span>
              </div>
            </div>

            {/* Skip Intro Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleComplete();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.1] text-xs font-mono text-slate-300 hover:text-white transition-all cursor-pointer backdrop-blur-md"
              title="Skip to portfolio"
              aria-label="Skip intro to portfolio"
            >
              <span>Skip Intro</span>
              <span className="text-[10px] text-slate-500 hidden sm:inline">[ESC]</span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
            </button>
          </div>

          {/* ================= CENTER DIALOGUE STAGE ================= */}
          <div className="relative z-10 my-auto max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -24, filter: 'blur(10px)' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center"
              >
                {/* Scene 3 Main Philosophy: "Good backends are boring on purpose." */}
                {activeScene.isMajor ? (
                  <div className="space-y-4">
                    <span className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 mb-2">
                      Core Principle
                    </span>
                    <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-tight text-white">
                      Good backends are{' '}
                      <span className="cinematic-highlight underline decoration-indigo-500/50 decoration-wavy decoration-2 underline-offset-8">
                        boring on purpose.
                      </span>
                    </h2>
                  </div>
                ) : activeScene.followUp ? (
                  /* Scene 5 Identity: "I'm Hariharan." */
                  <div className="space-y-4 max-w-2xl">
                    {activeScene.roleBadge && (
                      <span className="inline-block text-xs font-mono uppercase tracking-widest px-3.5 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 mb-1">
                        {activeScene.roleBadge}
                      </span>
                    )}
                    <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white drop-shadow-[0_0_40px_rgba(85,64,255,0.35)]">
                      {activeScene.text}
                    </h2>
                    <p className="font-sans text-base sm:text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-xl mx-auto pt-2">
                      {activeScene.followUp}
                    </p>
                  </div>
                ) : (
                  /* Standard Dialogue Scene */
                  <h2 className="font-display font-medium text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-snug text-slate-100 max-w-3xl">
                    "{activeScene.text}"
                  </h2>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ================= BOTTOM BAR WITH SCENE INDICATOR ================= */}
          <div className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
            {/* Scene Segment Progress Bar (6 segments) */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              {SCENES.map((sc, idx) => {
                const isPassed = idx < currentSceneIdx;
                const isCurrent = idx === currentSceneIdx;

                return (
                  <div
                    key={sc.id}
                    className="relative flex-1 sm:w-12 h-1 bg-white/[0.1] rounded-full overflow-hidden"
                  >
                    <motion.div
                      className={`h-full rounded-full ${
                        isPassed
                          ? 'bg-indigo-500 w-full'
                          : isCurrent
                          ? 'bg-gradient-to-r from-indigo-500 to-cyan-400'
                          : 'w-0'
                      }`}
                      initial={false}
                      animate={isCurrent ? { width: '100%' } : {}}
                      transition={
                        isCurrent
                          ? { duration: activeScene.duration / 1000, ease: 'linear' }
                          : { duration: 0.2 }
                      }
                    />
                  </div>
                );
              })}
            </div>

            {/* Right Hint */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="hidden sm:inline">Click or press [SPACE] to advance</span>
              <ChevronRight className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
