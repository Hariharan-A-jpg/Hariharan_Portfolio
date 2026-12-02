import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { KeyRound, Lightbulb, Sparkles } from 'lucide-react';
import { useTheme } from '../../../../context/themeContext';

export default function ClueInventory({
  discoveredClues,
  hintsUsed,
  maxHints,
  currentHintText,
  stageHintRevealed,
  onUseHint,
}) {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const remainingHints = Math.max(0, maxHints - hintsUsed);

  return (
    <aside className="space-y-4" aria-label="Clue Inventory and Hints">
      {/* Clue Inventory Card */}
      <div
        className={`p-4 rounded-2xl border space-y-3 ${
          isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-indigo-500" aria-hidden="true" />
            <h4 className={`font-display font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Clue Inventory
            </h4>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            {discoveredClues.length} found
          </span>
        </div>

        {discoveredClues.length === 0 ? (
          <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Inspect objects in the room to collect clues (+50 pts each).
          </p>
        ) : (
          <ul className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {discoveredClues.map((clue) => (
              <motion.li
                key={clue.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                animate={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
                className={`px-3 py-2 rounded-xl border text-xs font-mono flex items-center gap-2 ${
                  isDark
                    ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-200'
                    : 'bg-white border-indigo-200 text-indigo-900 shadow-2xs'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" aria-hidden="true" />
                <span className="break-words">{clue.label}</span>
              </motion.li>
            ))}
          </ul>
        )}
      </div>

      {/* Progressive Hint Panel */}
      <div
        className={`p-4 rounded-2xl border space-y-3 ${
          isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <h4 className={`font-display font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Field Hint
            </h4>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            {remainingHints}/{maxHints} left
          </span>
        </div>

        {stageHintRevealed ? (
          <div
            className={`p-3 rounded-xl border text-xs leading-relaxed ${
              isDark
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {currentHintText}
          </div>
        ) : (
          <button
            type="button"
            disabled={remainingHints <= 0}
            onClick={onUseHint}
            className={`w-full py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              isDark
                ? 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-300'
                : 'bg-white hover:bg-amber-50 border-amber-300 text-amber-800 shadow-2xs'
            }`}
          >
            {remainingHints > 0
              ? 'Reveal Stage Hint (-50 pts, forfeits +100 bonus)'
              : 'No Hints Remaining'}
          </button>
        )}
      </div>
    </aside>
  );
}
