import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/themeContext';
import SpiderCharacter3D from './SpiderCharacter3D';
import ChatWindow from './ChatWindow';

export default function SpiderAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCallout, setShowCallout] = useState(false);
  const { isDark } = useTheme();

  // Show friendly notification speech bubble after 2.5s delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCallout(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Keyboard shortcut: Press Escape to close chat if open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Floating Trigger Character Badge (Bottom Right) */}
      <AnimatePresence>
        {!isOpen && (
          <div className="fixed bottom-5 right-5 z-40 flex items-end gap-3 select-none">
            {/* Speech Callout Bubble */}
            {showCallout && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.85, x: 10 }}
                className={`hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl border shadow-xl backdrop-blur-md max-w-xs text-xs font-sans ${
                  isDark
                    ? 'bg-[#0f1424]/95 border-rose-500/30 text-slate-200'
                    : 'bg-white/95 border-rose-200 text-slate-800 shadow-[0_10px_25px_-5px_rgba(225,29,72,0.18)]'
                }`}
              >
                <div className="flex-1">
                  <span className="font-semibold text-rose-600 dark:text-rose-400 block font-mono text-[10px] uppercase">
                    3D AI Assistant
                  </span>
                  <span>Hey! Ask me about Hariharan's projects &amp; skills! 🕷️</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowCallout(false);
                  }}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full cursor-pointer"
                  title="Dismiss"
                  aria-label="Dismiss message bubble"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}

            {/* 3D Floating Hero Button */}
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setIsOpen(true);
                setShowCallout(false);
              }}
              className="relative cursor-pointer group"
              title="Chat with Hariharan's 3D AI Assistant"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setIsOpen(true);
                  setShowCallout(false);
                }
              }}
              aria-label="Open 3D AI Assistant Chat"
            >
              {/* Outer Glowing Energy Rings */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-rose-500 via-indigo-500 to-blue-500 opacity-70 blur-md group-hover:opacity-100 transition-opacity animate-pulse-slow" />

              {/* Main Circular Character Stage */}
              <div className={`relative w-16 h-16 sm:w-18 sm:h-18 rounded-full p-1 border-2 shadow-2xl flex items-center justify-center overflow-hidden transition-all ${
                isDark
                  ? 'bg-gradient-to-b from-[#180d22] to-[#070b1a] border-rose-500/50'
                  : 'bg-gradient-to-b from-white to-rose-50 border-rose-400'
              }`}>
                {/* 3D Superhero Character */}
                <div className="w-full h-full pointer-events-none">
                  <SpiderCharacter3D state="idle" isInteractive={false} cameraZ={2.6} />
                </div>

                {/* Status Indicator Pip */}
                <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-[#070b1a] flex items-center justify-center shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Expanded Modern Chat Window */}
      <AnimatePresence>
        {isOpen && <ChatWindow onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
