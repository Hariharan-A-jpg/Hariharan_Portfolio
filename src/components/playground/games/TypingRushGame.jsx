import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Play, RotateCcw, Keyboard, Trophy, Clock, Gauge, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../../../context/themeContext';
import { TYPING_SENTENCES, TYPING_CATEGORIES } from '../../../data/typingSentences';
import { calculateTypingMetrics } from '../../../utils/typingCalculations';
import { arcadeSound } from '../../../utils/arcadeSound';
import ScoreDisplay from '../ScoreDisplay';

const CHALLENGE_DURATION_SEC = 30;

function pickRandomSentence(category, excludeId = null) {
  const pool =
    category === 'All'
      ? TYPING_SENTENCES
      : TYPING_SENTENCES.filter((s) => s.category === category);
  const filtered = pool.length > 1 && excludeId ? pool.filter((s) => s.id !== excludeId) : pool;
  return filtered[Math.floor(Math.random() * filtered.length)] || TYPING_SENTENCES[0];
}

export default function TypingRushGame({
  bestWpm,
  soundEnabled,
  onBestWpm,
  onActiveChange,
  visibilityPauseToken,
  onBackToArcade,
}) {
  const { isDark } = useTheme();
  const inputRef = useRef(null);

  const [category, setCategory] = useState('All');
  const [sentenceObj, setSentenceObj] = useState(() => pickRandomSentence('All'));
  const [typedText, setTypedText] = useState('');
  const [phase, setPhase] = useState('IDLE'); // IDLE | READY | TYPING | RESULT
  const [timeLeft, setTimeLeft] = useState(CHALLENGE_DURATION_SEC);
  const [elapsedSec, setElapsedSec] = useState(0);

  const soundRef = useRef(soundEnabled);
  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    onActiveChange(phase === 'TYPING');
  }, [phase, onActiveChange]);

  // Pause/finish safely if tab becomes hidden while typing
  useEffect(() => {
    if (visibilityPauseToken > 0 && phase === 'TYPING') {
      setPhase('RESULT');
    }
  }, [visibilityPauseToken, phase]);

  const metrics = useMemo(
    () => calculateTypingMetrics(sentenceObj.text, typedText, elapsedSec),
    [sentenceObj.text, typedText, elapsedSec]
  );

  const finishRound = useCallback(
    (finalTyped, finalElapsed) => {
      const finalMetrics = calculateTypingMetrics(sentenceObj.text, finalTyped, finalElapsed);
      setPhase('RESULT');
      onBestWpm(finalMetrics.netWpm);
      arcadeSound.correct(soundRef.current);
    },
    [sentenceObj.text, onBestWpm]
  );

  // Countdown timer starts only once typing begins
  useEffect(() => {
    if (phase !== 'TYPING') return;

    const timer = setInterval(() => {
      setElapsedSec((e) => e + 1);
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('RESULT');
          arcadeSound.gameOver(soundRef.current);
          return 0;
        }
        if (prev <= 4) {
          arcadeSound.tick(soundRef.current);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  // Persist best WPM when reaching RESULT via timer expiration
  useEffect(() => {
    if (phase === 'RESULT') {
      onBestWpm(metrics.netWpm);
    }
  }, [phase, metrics.netWpm, onBestWpm]);

  const startOrReset = useCallback(
    (nextCategory = category) => {
      const next = pickRandomSentence(nextCategory, sentenceObj.id);
      setSentenceObj(next);
      setTypedText('');
      setTimeLeft(CHALLENGE_DURATION_SEC);
      setElapsedSec(0);
      setPhase('READY');
      arcadeSound.start(soundRef.current);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
    },
    [category, sentenceObj.id]
  );

  const handleInputChange = (e) => {
    if (phase === 'RESULT' || phase === 'IDLE') return;
    const val = e.target.value.slice(0, sentenceObj.text.length);

    if (phase === 'READY' && val.length > 0) {
      setPhase('TYPING');
      setElapsedSec(1);
    }

    setTypedText(val);

    if (val.length >= sentenceObj.text.length) {
      finishRound(val, Math.max(elapsedSec, 1));
    }
  };

  if (phase === 'IDLE') {
    return (
      <div className="max-w-2xl mx-auto py-4 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center mx-auto">
            <Keyboard className="w-6 h-6 text-sky-500" aria-hidden="true" />
          </div>
          <h3 className={`font-display font-bold text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Typing Rush — 30s Sprint
          </h3>
          <p className={`text-sm max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            How fast can you type like a developer? Your 30-second timer begins on your very first keystroke.
          </p>
        </div>

        {/* Category Picker */}
        <div
          className={`p-4 rounded-2xl border space-y-3 ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 text-center">
            Sentence Category
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {TYPING_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                      : isDark
                        ? 'bg-white/[0.04] border-white/[0.1] text-slate-300 hover:bg-white/[0.08]'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => startOrReset(category)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Start Typing Challenge</span>
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'RESULT') {
    return (
      <div className="max-w-lg mx-auto py-6 text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7 text-sky-500" aria-hidden="true" />
        </div>

        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-sky-500 font-semibold">
            Sprint Complete
          </span>
          <h3 className={`font-display font-bold text-3xl mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <ScoreDisplay value={metrics.netWpm} suffix=" WPM" animate />
          </h3>
          <p className={`text-xs font-mono mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Final Score: {metrics.score} pts • Best WPM: {Math.max(bestWpm, metrics.netWpm)} WPM
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase text-slate-500">Accuracy</span>
            <span className="font-mono font-bold text-base text-emerald-600 dark:text-emerald-400">
              {metrics.accuracy}%
            </span>
          </div>
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase text-slate-500">Correct</span>
            <span className={`font-mono font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {metrics.correctChars}
            </span>
          </div>
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase text-slate-500">Errors</span>
            <span className="font-mono font-bold text-base text-rose-500">
              {metrics.incorrectChars}
            </span>
          </div>
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase text-slate-500">Time Left</span>
            <span className={`font-mono font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {timeLeft}s
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startOrReset(category)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>New Sentence</span>
          </button>
          <button
            type="button"
            onClick={onBackToArcade}
            className={`px-5 py-2.5 rounded-xl border text-sm font-medium cursor-pointer ${
              isDark
                ? 'bg-white/[0.05] border-white/[0.12] text-slate-200 hover:bg-white/[0.1]'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Back to Arcade
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Live Stats HUD */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-slate-500">
            <Gauge className="w-3 h-3 text-sky-500" aria-hidden="true" />
            Live WPM
          </span>
          <span className={`font-mono font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {metrics.netWpm}
          </span>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="block font-mono text-[10px] uppercase text-slate-500">Accuracy</span>
          <span className="font-mono font-bold text-lg text-emerald-600 dark:text-emerald-400">
            {metrics.accuracy}%
          </span>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-slate-500">
            <Clock className="w-3 h-3 text-indigo-500" aria-hidden="true" />
            Time Left
          </span>
          <span
            className={`font-mono font-bold text-lg ${
              timeLeft <= 5 ? 'text-rose-500' : isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {timeLeft}s
          </span>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-slate-500">
            <Trophy className="w-3 h-3 text-amber-500" aria-hidden="true" />
            Best WPM
          </span>
          <span className="font-mono font-bold text-lg text-amber-500">
            {Math.max(bestWpm, metrics.netWpm)}
          </span>
        </div>
      </div>

      {/* Category & Sentence Meta */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span
          className={`px-2.5 py-1 rounded-full border ${
            isDark
              ? 'bg-sky-500/10 border-sky-500/30 text-sky-300'
              : 'bg-sky-50 border-sky-200 text-sky-700'
          }`}
        >
          {sentenceObj.category} • {sentenceObj.length}
        </span>
        <span className="text-slate-500">
          {metrics.correctChars} ok / {metrics.incorrectChars} err / {metrics.remainingChars} left
        </span>
      </div>

      {/* Prompt Display Box */}
      <div
        onClick={() => inputRef.current?.focus()}
        className={`p-4 sm:p-6 rounded-2xl border cursor-text transition-colors ${
          isDark
            ? 'bg-[#0B1317] border-white/[0.1] hover:border-sky-500/40'
            : 'bg-slate-50 border-slate-200 hover:border-sky-400'
        }`}
      >
        <p className="font-mono text-base sm:text-lg leading-relaxed break-words whitespace-pre-wrap select-none">
          {sentenceObj.text.split('').map((char, index) => {
            const typedChar = typedText[index];
            const isCurrent = index === typedText.length;

            let charClass = isDark ? 'text-slate-500' : 'text-slate-400';
            if (typedChar !== undefined) {
              charClass =
                typedChar === char
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400 bg-rose-500/15 rounded-xs';
            } else if (isCurrent) {
              charClass = isDark
                ? 'text-white border-b-2 border-sky-400'
                : 'text-slate-900 border-b-2 border-sky-600';
            }

            return (
              <span key={index} className={charClass}>
                {char}
              </span>
            );
          })}
        </p>
      </div>

      {/* Accessible Typing Input (works seamlessly on desktop & mobile virtual keyboards) */}
      <div className="space-y-2">
        <label htmlFor="typing-rush-input" className="sr-only">
          Type the displayed sentence here
        </label>
        <textarea
          ref={inputRef}
          id="typing-rush-input"
          rows={2}
          value={typedText}
          onChange={handleInputChange}
          placeholder={phase === 'READY' ? 'Start typing here to begin the 30s countdown...' : ''}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className={`w-full p-3.5 rounded-xl border font-mono text-sm sm:text-base resize-none focus:outline-none focus:ring-2 focus:ring-sky-500 ${
            isDark
              ? 'bg-white/[0.04] border-white/[0.12] text-white placeholder:text-slate-500'
              : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
          }`}
        />

        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-slate-500">
            {phase === 'READY' ? 'Waiting for first keystroke...' : 'Timer active — keep typing!'}
          </span>
          <button
            type="button"
            onClick={() => startOrReset(category)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
              isDark
                ? 'bg-white/[0.05] border-white/[0.1] text-slate-200 hover:bg-white/[0.1]'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Restart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
