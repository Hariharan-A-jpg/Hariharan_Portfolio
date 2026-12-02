import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  Trophy,
  Terminal,
  ArrowRight,
  Pause,
} from 'lucide-react';
import { useTheme } from '../../../context/themeContext';
import { CODE_BREAKER_QUESTIONS } from '../../../data/codeBreakerQuestions';
import { arcadeSound } from '../../../utils/arcadeSound';
import ScoreDisplay from '../ScoreDisplay';

const QUESTION_TIME_SEC = 30;
const ROUND_SIZE = 8;

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

const TOPIC_BADGE_STYLES = {
  JavaScript: 'bg-amber-500/10 text-amber-700 border-amber-300 dark:text-amber-300 dark:border-amber-500/30',
  Python: 'bg-sky-500/10 text-sky-700 border-sky-300 dark:text-sky-300 dark:border-sky-500/30',
  Java: 'bg-rose-500/10 text-rose-700 border-rose-300 dark:text-rose-300 dark:border-rose-500/30',
  SQL: 'bg-emerald-500/10 text-emerald-700 border-emerald-300 dark:text-emerald-300 dark:border-emerald-500/30',
};

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getBasePoints(difficulty) {
  if (difficulty === 'Hard') return 200;
  if (difficulty === 'Medium') return 150;
  return 100;
}

export default function CodeBreakerGame({
  bestScore,
  soundEnabled,
  onBestScore,
  onActiveChange,
  visibilityPauseToken,
  onBackToArcade,
}) {
  const { isDark } = useTheme();
  const [difficulty, setDifficulty] = useState('All');
  const [phase, setPhase] = useState('IDLE'); // IDLE | PLAYING | RESULT
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SEC);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const scoredQuestionIdsRef = useRef(new Set());

  const soundRef = useRef(soundEnabled);
  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    onActiveChange(phase === 'PLAYING');
  }, [phase, onActiveChange]);

  // Auto-pause if tab becomes hidden
  useEffect(() => {
    if (visibilityPauseToken > 0 && phase === 'PLAYING' && selectedOption === null) {
      setIsPaused(true);
    }
  }, [visibilityPauseToken, phase, selectedOption]);

  const startRound = useCallback(
    (chosenDifficulty = difficulty) => {
      const pool =
        chosenDifficulty === 'All'
          ? CODE_BREAKER_QUESTIONS
          : CODE_BREAKER_QUESTIONS.filter((q) => q.difficulty === chosenDifficulty);

      const picked = shuffleArray(pool).slice(0, Math.min(ROUND_SIZE, pool.length));
      scoredQuestionIdsRef.current = new Set();
      setQuestions(picked);
      setCurrentIndex(0);
      setSelectedOption(null);
      setTimeLeft(QUESTION_TIME_SEC);
      setIsPaused(false);
      setScore(0);
      setCorrectCount(0);
      setPhase('PLAYING');
      arcadeSound.start(soundRef.current);
    },
    [difficulty]
  );

  const currentQuestion = questions[currentIndex] || null;
  const isAnswered = selectedOption !== null;

  // Countdown timer per question
  useEffect(() => {
    if (phase !== 'PLAYING' || isAnswered || isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Time expired -> lock question as timed out (-1)
          setSelectedOption(-1);
          arcadeSound.incorrect(soundRef.current);
          return 0;
        }
        if (prev <= 4) {
          arcadeSound.tick(soundRef.current);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, isAnswered, isPaused]);

  const handleSelectOption = (optionIndex) => {
    if (!currentQuestion || isAnswered || isPaused) return;
    // Prevent duplicate scoring for one question
    if (scoredQuestionIdsRef.current.has(currentQuestion.id)) return;
    scoredQuestionIdsRef.current.add(currentQuestion.id);

    setSelectedOption(optionIndex);
    const isCorrect = optionIndex === currentQuestion.correctIndex;

    if (isCorrect) {
      const earned = getBasePoints(currentQuestion.difficulty) + Math.floor(timeLeft / 2);
      const nextScore = score + earned;
      setScore(nextScore);
      setCorrectCount((c) => c + 1);
      onBestScore(nextScore);
      arcadeSound.correct(soundRef.current);
    } else {
      arcadeSound.incorrect(soundRef.current);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      onBestScore(score);
      setPhase('RESULT');
    } else {
      setCurrentIndex((idx) => idx + 1);
      setSelectedOption(null);
      setTimeLeft(QUESTION_TIME_SEC);
      setIsPaused(false);
    }
  };

  // IDLE / START SCREEN
  if (phase === 'IDLE') {
    return (
      <div className="max-w-2xl mx-auto py-4 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center mx-auto">
            <Terminal className="w-6 h-6 text-indigo-500" aria-hidden="true" />
          </div>
          <h3 className={`font-display font-bold text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Code Breaker — Bug Hunt
          </h3>
          <p className={`text-sm max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Inspect short JavaScript, Python, Java, and SQL snippets. Spot the intentional bug before the 30-second timer runs out.
          </p>
        </div>

        {/* Difficulty Picker */}
        <div
          className={`p-4 rounded-2xl border space-y-3 ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 text-center">
            Select Difficulty Mode
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {DIFFICULTIES.map((diff) => {
              const active = difficulty === diff;
              return (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                      : isDark
                        ? 'bg-white/[0.04] border-white/[0.1] text-slate-300 hover:bg-white/[0.08]'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {diff}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startRound(difficulty)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Start Debugging</span>
          </button>
        </div>
      </div>
    );
  }

  // RESULT SCREEN
  if (phase === 'RESULT') {
    const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    return (
      <div className="max-w-lg mx-auto py-6 text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto">
          <Trophy className="w-7 h-7 text-amber-500" aria-hidden="true" />
        </div>

        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-500 font-semibold">
            Investigation Complete
          </span>
          <h3 className={`font-display font-bold text-3xl mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <ScoreDisplay value={score} suffix=" pts" animate />
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase text-slate-500">Accuracy</span>
            <span className="font-mono font-bold text-lg text-emerald-600 dark:text-emerald-400">
              {accuracy}%
            </span>
          </div>
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase text-slate-500">Solved</span>
            <span className={`font-mono font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {correctCount}/{questions.length}
            </span>
          </div>
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase text-slate-500">Best</span>
            <span className="font-mono font-bold text-lg text-amber-500">
              {Math.max(bestScore, score)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startRound(difficulty)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Play Again</span>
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

  if (!currentQuestion) return null;

  const progressPct = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="space-y-4">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border ${
              TOPIC_BADGE_STYLES[currentQuestion.topic] || ''
            }`}
          >
            {currentQuestion.topic}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-mono border ${
              isDark ? 'bg-white/[0.05] border-white/[0.1] text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {currentQuestion.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>
            Q {currentIndex + 1}/{questions.length}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold ${
              timeLeft <= 5
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                : isDark
                  ? 'bg-white/[0.04] border-white/[0.1] text-slate-200'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {timeLeft}s
          </span>
          <span className="font-bold text-indigo-600 dark:text-indigo-400">
            {score} pts
          </span>
          {!isAnswered && (
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume timer' : 'Pause timer'}
              className={`p-1.5 rounded-lg border cursor-pointer ${
                isDark ? 'border-white/[0.1] text-slate-300' : 'border-slate-200 text-slate-600'
              }`}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/[0.08]' : 'bg-slate-200'}`}>
        <div
          className="h-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question Prompt */}
      <div>
        <h3 className={`font-display font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {currentQuestion.title}
        </h3>
        <p className={`text-sm mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {currentQuestion.prompt}
        </p>
      </div>

      {/* Code Snippet (horizontally scrollable on mobile) */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 text-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-800 bg-slate-900/80">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-mono text-[10px] text-slate-400 uppercase">{currentQuestion.topic}</span>
        </div>
        <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
          <code>{currentQuestion.code}</code>
        </pre>
      </div>

      {/* Paused Notice */}
      {isPaused && !isAnswered ? (
        <div
          className={`p-6 rounded-xl border text-center space-y-3 ${
            isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <p className="font-display font-semibold text-base">Challenge Paused</p>
          <button
            type="button"
            onClick={() => setIsPaused(false)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Resume Question</span>
          </button>
        </div>
      ) : (
        /* Multiple Choice Options */
        <div className="grid grid-cols-1 gap-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const isCorrectOpt = idx === currentQuestion.correctIndex;
            const isSelected = idx === selectedOption;

            let styleClass = isDark
              ? 'bg-white/[0.03] border-white/[0.1] hover:border-indigo-400/60 hover:bg-white/[0.06] text-slate-200'
              : 'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800';

            if (isAnswered) {
              if (isCorrectOpt) {
                styleClass = isDark
                  ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-400 text-emerald-900';
              } else if (isSelected) {
                styleClass = isDark
                  ? 'bg-rose-500/15 border-rose-500/50 text-rose-200'
                  : 'bg-rose-50 border-rose-400 text-rose-900';
              } else {
                styleClass = isDark
                  ? 'bg-white/[0.02] border-white/[0.06] text-slate-500'
                  : 'bg-slate-50 border-slate-200 text-slate-400';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${styleClass}`}
              >
                <span className="flex items-start gap-2.5">
                  <span className="font-mono text-xs opacity-70 mt-0.5">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span>{opt}</span>
                </span>
                {isAnswered && isCorrectOpt && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                {isAnswered && isSelected && !isCorrectOpt && (
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Explanation & Next */}
      {isAnswered && (
        <div
          className={`p-4 rounded-xl border space-y-3 ${
            selectedOption === currentQuestion.correctIndex
              ? isDark
                ? 'bg-emerald-500/10 border-emerald-500/30'
                : 'bg-emerald-50 border-emerald-200'
              : isDark
                ? 'bg-rose-500/10 border-rose-500/30'
                : 'bg-rose-50 border-rose-200'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-display font-bold text-sm ${
                selectedOption === currentQuestion.correctIndex
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {selectedOption === -1
                ? 'Time Up!'
                : selectedOption === currentQuestion.correctIndex
                  ? 'Correct Diagnosis!'
                  : 'Not Quite — Here Is Why:'}
            </span>
          </div>
          <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
            {currentQuestion.explanation}
          </p>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
            >
              <span>{currentIndex + 1 >= questions.length ? 'View Final Score' : 'Next Question'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
