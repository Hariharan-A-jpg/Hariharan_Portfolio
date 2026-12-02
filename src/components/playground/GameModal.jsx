import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ArrowLeft, AlertTriangle } from 'lucide-react';
import { useTheme } from '../../context/themeContext';
import SoundToggle from './SoundToggle';

export default function GameModal({
  gameMeta,
  onClose,
  soundEnabled,
  onToggleSound,
  hasActiveProgress,
  onVisibilityPause,
  children,
}) {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [confirmExit, setConfirmExit] = useState(false);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  const requestClose = useCallback(() => {
    if (hasActiveProgress) {
      setConfirmExit(true);
    } else {
      onClose();
    }
  }, [hasActiveProgress, onClose]);

  useEffect(() => {
    if (!gameMeta) return;
    previousFocusRef.current = document.activeElement;
    document.body.dataset.arcadeOpen = 'true';
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    return () => {
      clearTimeout(focusTimer);
      delete document.body.dataset.arcadeOpen;
      document.body.style.overflow = '';
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [gameMeta]);

  useEffect(() => {
    if (!gameMeta) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (confirmExit) {
          setConfirmExit(false);
        } else {
          requestClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameMeta, confirmExit, requestClose]);

  useEffect(() => {
    if (!gameMeta) return;
    const handleVisibility = () => {
      if (document.hidden && onVisibilityPause) {
        onVisibilityPause();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [gameMeta, onVisibilityPause]);

  if (!gameMeta) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto bg-slate-950/60 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="arcade-modal-title"
        data-arcade-modal="true"
      >
        {/* Backdrop */}
        <div className="fixed inset-0" onClick={requestClose} aria-hidden="true" />

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className={`relative w-full max-w-4xl max-h-[94vh] overflow-y-auto my-auto rounded-2xl border shadow-2xl z-10 ${
            isDark
              ? 'bg-[#0F1A20] border-white/[0.12] text-slate-200'
              : 'bg-white border-slate-200 text-slate-800'
          }`}
        >
          {/* Modal Top Bar */}
          <div
            className={`sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b backdrop-blur-md ${
              isDark
                ? 'bg-[#0F1A20]/95 border-white/[0.08]'
                : 'bg-white/95 border-slate-200/80'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={requestClose}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isDark
                    ? 'bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.1] text-slate-300'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Back to Arcade</span>
              </button>

              <div className="min-w-0">
                <span className={`block font-mono text-[10px] uppercase tracking-widest ${gameMeta.accentText}`}>
                  {gameMeta.tag}
                </span>
                <h2
                  id="arcade-modal-title"
                  className={`font-display font-bold text-base sm:text-lg truncate ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {gameMeta.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={requestClose}
                aria-label={`Close ${gameMeta.title}`}
                className={`p-2 rounded-xl border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isDark
                    ? 'bg-white/[0.05] hover:bg-white/[0.12] border-white/[0.1] text-slate-300 hover:text-white'
                    : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Unsaved Progress Confirmation Banner */}
          {confirmExit && (
            <div
              role="alertdialog"
              aria-label="Confirm leaving active game"
              className={`mx-4 sm:mx-6 mt-4 p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                isDark
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                <span>A game is currently in progress. Leave and discard this run?</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmExit(false)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                    isDark
                      ? 'bg-white/[0.06] border-white/[0.15] text-white hover:bg-white/[0.12]'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Keep Playing
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmExit(false);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                >
                  Leave Game
                </button>
              </div>
            </div>
          )}

          {/* Game Body */}
          <div className="p-4 sm:p-6">{children}</div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
