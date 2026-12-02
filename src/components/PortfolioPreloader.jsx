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
    duration: 1900,
  },
];

const PHILOSOPHY_WORDS = ['Good', 'backends', 'are', 'boring', 'on', 'purpose.'];
const HARIHARAN_CHARS = ['H', 'a', 'r', 'i', 'h', 'a', 'r', 'a', 'n', '.'];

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
  const standardWords = activeScene.text.split(' ');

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

          {/* ================= 2D ANIMATED BACKGROUND RINGS & DOODLES ================= */}
          <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            {/* Rotating Outer Dashed 2D Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              className="w-[340px] h-[340px] sm:w-[540px] sm:h-[540px] rounded-full border border-dashed border-indigo-300/40"
            />
            {/* Counter-Rotating Inner 2D Ring */}
            <motion.div
              animate={{ rotate: -360, scale: [1, 1.04, 1] }}
              transition={{
                rotate: { duration: 26, repeat: Infinity, ease: 'linear' },
                scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute w-[230px] h-[230px] sm:w-[370px] sm:h-[370px] rounded-full border border-sky-300/35"
            />

            {/* Floating 2D Code Brackets Doodle (Top-Left) */}
            <motion.svg
              width="90"
              height="90"
              viewBox="0 0 90 90"
              fill="none"
              className="hidden sm:block absolute top-24 left-12 opacity-30"
              animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M28 20C18 20 18 30 18 38C18 43 13 45 10 46C13 47 18 49 18 54C18 62 18 72 28 72"
                stroke="#4f46e5"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M62 20C72 20 72 30 72 38C72 43 77 45 80 46C77 47 72 49 72 54C72 62 72 72 62 72"
                stroke="#0284c7"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path d="M49 30L41 62" stroke="#4f46e5" strokeWidth="2.2" strokeLinecap="round" />
            </motion.svg>

            {/* Floating 2D Sparkle Cluster (Bottom-Right) */}
            <motion.svg
              width="86"
              height="86"
              viewBox="0 0 86 86"
              fill="none"
              className="hidden sm:block absolute bottom-24 right-14 opacity-35"
              animate={{ scale: [1, 1.12, 1], rotate: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M36 14C38 28 43 33 57 35C43 37 38 42 36 56C34 42 29 37 15 35C29 33 34 28 36 14Z"
                stroke="#4f46e5"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M66 52C67 58 70 61 76 62C70 63 67 66 66 72C65 66 62 63 56 62C62 61 65 58 66 52Z"
                stroke="#0284c7"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* Floating 2D Code Window Doodle (Top-Right) */}
            <motion.svg
              width="106"
              height="80"
              viewBox="0 0 106 80"
              fill="none"
              className="hidden md:block absolute top-24 right-14 opacity-35"
              animate={{ y: [0, -8, 0], rotate: [2, -2, 2] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="8" y="8" width="90" height="62" rx="11" fill="rgba(79,70,229,0.06)" stroke="#4f46e5" strokeWidth="2" />
              <line x1="8" y1="23" x2="98" y2="23" stroke="#4f46e5" strokeWidth="1.6" />
              <circle cx="19" cy="15.5" r="2.2" fill="#ef4444" />
              <circle cx="27" cy="15.5" r="2.2" fill="#f59e0b" />
              <circle cx="35" cy="15.5" r="2.2" fill="#10b981" />
              <motion.rect
                x="18"
                y="32"
                width="36"
                height="4.5"
                rx="2.2"
                fill="#4f46e5"
                animate={{ width: [24, 44, 24] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.rect
                x="18"
                y="42"
                width="58"
                height="4.5"
                rx="2.2"
                fill="#0284c7"
                animate={{ width: [46, 66, 46] }}
                transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <rect x="18" y="52" width="28" height="4.5" rx="2.2" fill="#4f46e5" fillOpacity="0.55" />
              <motion.rect
                x="50"
                y="51"
                width="5.5"
                height="6.5"
                rx="1.2"
                fill="#0284c7"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />
            </motion.svg>

            {/* Self-Drawing 2D Dashed Circuit Loop (Bottom-Left) */}
            <motion.svg
              width="160"
              height="80"
              viewBox="0 0 160 80"
              fill="none"
              className="hidden md:block absolute bottom-24 left-12 opacity-35"
              animate={{ x: [0, 5, 0], y: [0, -4, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.path
                d="M12 60C38 18 72 74 106 32C122 14 138 22 148 38"
                stroke="#0284c7"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
              />
              <circle cx="12" cy="60" r="4" stroke="#4f46e5" strokeWidth="2" />
              <motion.circle
                cx="148"
                cy="38"
                r="4.5"
                fill="#4f46e5"
                fillOpacity="0.35"
                stroke="#4f46e5"
                strokeWidth="2"
                animate={{ scale: [1, 1.35, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                style={{ transformOrigin: '148px 38px' }}
              />
            </motion.svg>

            {/* Drifting 2D Micro-Shapes (+, circle, diamond, squiggle) */}
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute top-1/3 left-[16%] opacity-35"
              animate={{ rotate: [0, 90, 0], y: [0, -12, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M12 4V20M4 12H20" stroke="#4f46e5" strokeWidth="2.2" strokeLinecap="round" />
            </motion.svg>
            <motion.svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              className="absolute bottom-1/3 right-[18%] opacity-35"
              animate={{ rotate: [0, -45, 0], y: [0, 10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="6" y="6" width="10" height="10" rx="2" transform="rotate(45 11 11)" stroke="#0284c7" strokeWidth="2" />
            </motion.svg>
            <motion.svg
              width="48"
              height="18"
              viewBox="0 0 48 18"
              fill="none"
              className="hidden sm:block absolute top-[28%] right-[24%] opacity-30"
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M3 10C10 3 16 15 24 9C32 3 38 14 45 8" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" />
            </motion.svg>
          </div>

          {/* ================= TOP HEADER BAR ================= */}
          <div className="relative z-10 flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <motion.div
                key={activeScene.id + '-badge'}
                initial={{ scale: 0.85, rotate: -8 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-display font-bold text-xs tracking-wider shadow-sm shadow-indigo-500/25"
              >
                HA
              </motion.div>
              <motion.span
                key={activeScene.step}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-mono text-xs text-slate-500 font-medium tracking-wider"
              >
                {activeScene.step}
              </motion.span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleComplete();
              }}
              className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white/90 hover:bg-white text-xs font-mono text-slate-700 hover:text-indigo-600 transition-all cursor-pointer shadow-xs"
              title="Skip to portfolio"
              aria-label="Skip intro to portfolio"
            >
              <span>Skip Intro</span>
              <span className="text-[10px] text-slate-400 hidden sm:inline">[ESC]</span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-600 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* ================= CENTER DIALOGUE STAGE ================= */}
          <div className="relative z-10 my-auto max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center justify-center"
              >
                {/* Final Scene Expanding 2D Ripple Ring */}
                {activeScene.isFinal && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ scale: 0.4, opacity: 0.7 }}
                    animate={{ scale: 2.2, opacity: 0 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                    className="absolute w-40 h-40 rounded-full border-2 border-indigo-400/50 pointer-events-none"
                  />
                )}

                {/* Scene-Reactive 2D Doodle Icon */}
                {(activeScene.id === 'question' || activeScene.id === 'reality') && (
                  <motion.svg
                    aria-hidden="true"
                    width="44"
                    height="44"
                    viewBox="0 0 44 44"
                    fill="none"
                    className="mb-4 opacity-80"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.85, y: [0, -4, 0] }}
                    transition={{ y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }, duration: 0.35 }}
                  >
                    <path
                      d="M22 8C15.9 8 11 12.9 11 19C11 22.9 13 26.3 16 28.2V31C16 32.1 16.9 33 18 33H26C27.1 33 28 32.1 28 31V28.2C31 26.3 33 22.9 33 19C33 12.9 28.1 8 22 8Z"
                      fill="rgba(79,70,229,0.08)"
                      stroke="#4f46e5"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path d="M18 36H26" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
                    <path d="M22 3V5M7 19H5M39 19H37M10.5 7.5L12 9M33.5 7.5L32 9" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" />
                  </motion.svg>
                )}

                {(activeScene.id === 'philosophy' || activeScene.id === 'explanation') && (
                  <motion.svg
                    aria-hidden="true"
                    width="44"
                    height="44"
                    viewBox="0 0 44 44"
                    fill="none"
                    className="mb-4 opacity-80"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  >
                    <circle cx="22" cy="22" r="7" stroke="#4f46e5" strokeWidth="2.2" />
                    <path
                      d="M22 6V10M22 34V38M6 22H10M34 22H38M10.7 10.7L13.5 13.5M30.5 30.5L33.3 33.3M33.3 10.7L30.5 13.5M13.5 30.5L10.7 33.3"
                      stroke="#0284c7"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                )}

                {activeScene.isFinal && (
                  <motion.svg
                    aria-hidden="true"
                    width="52"
                    height="44"
                    viewBox="0 0 52 44"
                    fill="none"
                    className="mb-4 opacity-85"
                    initial={{ x: -16, y: 8, opacity: 0 }}
                    animate={{ x: [0, 6, 0], y: [0, -5, 0], opacity: 0.9 }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <path
                      d="M6 22L44 8L32 36L24 25L6 22Z"
                      fill="rgba(79,70,229,0.1)"
                      stroke="#4f46e5"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path d="M44 8L24 25V34L30 28" stroke="#0284c7" strokeWidth="1.8" strokeLinejoin="round" />
                  </motion.svg>
                )}

                {activeScene.isMajor ? (
                  /* Scene 3: Word-by-word masked reveal */
                  <div className="space-y-4">
                    <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-tight text-slate-900 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1">
                      {PHILOSOPHY_WORDS.map((word, wIdx) => {
                        const isHighlight = wIdx >= 3; // "boring on purpose."
                        return (
                          <span key={word + wIdx} className="inline-block overflow-hidden py-1">
                            <motion.span
                              initial={{ y: '100%', opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{
                                duration: 0.5,
                                delay: 0.08 + wIdx * 0.1,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`inline-block ${
                                isHighlight
                                  ? 'cinematic-highlight underline decoration-indigo-400/50 decoration-wavy decoration-2 underline-offset-8'
                                  : ''
                              }`}
                            >
                              {word}
                            </motion.span>
                          </span>
                        );
                      })}
                    </h2>
                  </div>
                ) : activeScene.followUp ? (
                  /* Scene 5: Kinetic letter-by-letter reveal + 2D self-drawing underline */
                  <div className="space-y-4 max-w-2xl flex flex-col items-center">
                    {activeScene.roleBadge && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.05 }}
                        className="inline-block text-xs font-mono uppercase tracking-widest px-3.5 py-1 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold"
                      >
                        {activeScene.roleBadge}
                      </motion.span>
                    )}

                    <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-slate-900 flex flex-wrap items-center justify-center gap-x-3">
                      <motion.span
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                      >
                        I&apos;m
                      </motion.span>
                      <span className="inline-flex">
                        {HARIHARAN_CHARS.map((ch, cIdx) => (
                          <motion.span
                            key={cIdx}
                            initial={{ opacity: 0, y: 24, rotate: -8 }}
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 22,
                              delay: 0.18 + cIdx * 0.04,
                            }}
                            className="inline-block text-indigo-600"
                          >
                            {ch}
                          </motion.span>
                        ))}
                      </span>
                    </h2>

                    {/* 2D Self-Drawing Underline */}
                    <svg width="140" height="12" viewBox="0 0 140 12" fill="none" aria-hidden="true">
                      <motion.path
                        d="M4 8C34 2 70 11 104 5C118 3 128 6 136 4"
                        stroke="#4f46e5"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>

                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.55 }}
                      className="font-sans text-base sm:text-xl md:text-2xl text-slate-600 font-normal leading-relaxed max-w-xl mx-auto pt-1"
                    >
                      {activeScene.followUp}
                    </motion.p>
                  </div>
                ) : (
                  /* Scenes 1, 2, 4, 6: Masked word-by-word 2D kinetic reveal */
                  <h2 className="font-display font-semibold text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-snug text-slate-900 max-w-3xl flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1">
                    {standardWords.map((word, wIdx) => (
                      <span key={word + wIdx} className="inline-block overflow-hidden py-0.5">
                        <motion.span
                          initial={{ y: '100%', opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{
                            duration: 0.48,
                            delay: 0.05 + wIdx * 0.065,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`inline-block ${
                            activeScene.isFinal && wIdx >= standardWords.length - 1
                              ? 'text-indigo-600 font-bold'
                              : ''
                          }`}
                        >
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </h2>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ================= BOTTOM BAR WITH CLICKABLE SCENE PROGRESS ================= */}
          <div className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              {SCENES.map((sc, idx) => {
                const isPassed = idx < currentSceneIdx;
                const isCurrent = idx === currentSceneIdx;

                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSceneIdx(idx);
                    }}
                    aria-label={`Jump to intro scene ${idx + 1}`}
                    className="relative flex-1 sm:w-12 h-1.5 bg-slate-200 rounded-full overflow-hidden cursor-pointer hover:bg-slate-300 transition-colors"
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
                  </button>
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
