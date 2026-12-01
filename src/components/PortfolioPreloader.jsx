import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import './PortfolioPreloader.css';

const SCENES = [
  {
    id: 'question',
    step: '01 / 06',
    text: 'Ever wondered what makes great software?',
    duration: 2400,
  },
  {
    id: 'reality',
    step: '02 / 06',
    text: "It's not always what you see.",
    duration: 2300,
  },
  {
    id: 'philosophy',
    step: '03 / 06',
    text: 'Good backends are boring on purpose.',
    isMajor: true,
    duration: 3200,
  },
  {
    id: 'explanation',
    step: '04 / 06',
    text: 'Because reliability is more impressive than complexity.',
    duration: 2600,
  },
  {
    id: 'identity',
    step: '05 / 06',
    text: "I'm Hariharan.",
    followUp: 'A developer who loves building intelligent systems and meaningful digital experiences.',
    roleBadge: 'Full-Stack Developer | AI/ML Engineer',
    duration: 3000,
  },
  {
    id: 'welcome',
    step: '06 / 06',
    text: 'Welcome to my world.',
    isFinal: true,
    duration: 1800,
  },
];

const PHILOSOPHY_WORDS = ['Good', 'backends', 'are', 'boring', 'on', 'purpose.'];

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

  const handleComplete = useCallback(() => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.setItem('portfolio_cinematic_seen', 'true');
    }
    setIsVisible(false);
    if (onFinish) onFinish();
  }, [onFinish]);

  const advanceScene = useCallback(() => {
    setCurrentSceneIdx((prev) => {
      if (prev >= SCENES.length - 1) {
        handleComplete();
        return prev;
      }
      return prev + 1;
    });
  }, [handleComplete]);

  useEffect(() => {
    if (!isVisible) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const currentScene = SCENES[currentSceneIdx];
    timerRef.current = setTimeout(() => {
      advanceScene();
    }, currentScene.duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.body.style.overflow = '';
    };
  }, [isVisible, currentSceneIdx, advanceScene]);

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
              duration: 0.9,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          onMouseMove={handleMouseMove}
          onClick={advanceScene}
          className="fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-12 overflow-hidden cinematic-overlay text-slate-900 select-none cursor-pointer"
          aria-label="Cinematic Philosophy Intro"
        >
          {/* Ambient Cursor Spotlight & Subtle Grid */}
          <div className="absolute inset-0 cinematic-spotlight pointer-events-none" />
          <div className="absolute inset-0 cinematic-vignette pointer-events-none" />
          <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

          {/* Top Header Bar */}
          <div className="relative z-10 flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-display font-bold text-xs tracking-wider shadow-sm shadow-indigo-500/25">
                HA
              </div>
              <span className="font-mono text-xs text-slate-500 font-medium tracking-wider">
                {activeScene.step}
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleComplete();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white/90 hover:bg-white text-xs font-mono text-slate-700 hover:text-indigo-600 transition-all cursor-pointer shadow-xs"
              title="Skip to portfolio"
              aria-label="Skip intro to portfolio"
            >
              <span>Skip Intro</span>
              <span className="text-[10px] text-slate-400 hidden sm:inline">[ESC]</span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
            </button>
          </div>

          {/* Center Dialogue Stage */}
          <div className="relative z-10 my-auto max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center"
              >
                {activeScene.isMajor ? (
                  <div className="space-y-4">
                    <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-tight text-slate-900 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1">
                      {PHILOSOPHY_WORDS.map((word, wIdx) => {
                        const isHighlight = wIdx >= 3; // "boring on purpose."
                        return (
                          <motion.span
                            key={word + wIdx}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.45,
                              delay: 0.1 + wIdx * 0.11,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={
                              isHighlight
                                ? 'cinematic-highlight underline decoration-indigo-400/50 decoration-wavy decoration-2 underline-offset-8'
                                : ''
                            }
                          >
                            {word}
                          </motion.span>
                        );
                      })}
                    </h2>
                  </div>
                ) : activeScene.followUp ? (
                  <div className="space-y-4 max-w-2xl">
                    {activeScene.roleBadge && (
                      <span className="inline-block text-xs font-mono uppercase tracking-widest px-3.5 py-1 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold">
                        {activeScene.roleBadge}
                      </span>
                    )}
                    <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-slate-900">
                      {activeScene.text}
                    </h2>
                    <p className="font-sans text-base sm:text-xl md:text-2xl text-slate-600 font-normal leading-relaxed max-w-xl mx-auto pt-1">
                      {activeScene.followUp}
                    </p>
                  </div>
                ) : (
                  <h2 className="font-display font-semibold text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-snug text-slate-900 max-w-3xl">
                    {activeScene.text}
                  </h2>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Bar with Scene Progress */}
          <div className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              {SCENES.map((sc, idx) => {
                const isPassed = idx < currentSceneIdx;
                const isCurrent = idx === currentSceneIdx;

                return (
                  <div
                    key={sc.id}
                    className="relative flex-1 sm:w-12 h-1 bg-slate-200 rounded-full overflow-hidden"
                  >
                    <motion.div
                      className={`h-full rounded-full ${
                        isPassed
                          ? 'bg-indigo-600 w-full'
                          : isCurrent
                          ? 'bg-gradient-to-r from-indigo-600 to-sky-500'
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

            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <span className="hidden sm:inline">Click or press [SPACE] to advance</span>
              <ChevronRight className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
