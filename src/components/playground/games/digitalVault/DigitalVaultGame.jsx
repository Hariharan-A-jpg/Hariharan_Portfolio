import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Trophy,
  AlertTriangle,
  LockOpen,
} from 'lucide-react';
import { useTheme } from '../../../../context/themeContext';
import { DIFFICULTY_CONFIG, getVaultPuzzleSet } from '../../../../data/digitalVaultConfig';
import {
  createInitialVaultState,
  discoverClueInState,
  applyHintInState,
  recordMistakeInState,
  validateStageSubmission,
  completeStageInState,
  formatTimeMMSS,
} from '../../../../utils/digitalVaultEngine';
import {
  readFastestVaultTime,
  updateFastestVaultTime,
  readVaultProgress,
  writeVaultProgress,
  clearVaultProgress,
} from '../../../../utils/arcadeStorage';
import { arcadeSound } from '../../../../utils/arcadeSound';
import ScoreDisplay from '../../ScoreDisplay';
import ClueInventory from './ClueInventory';
import StageRoomView from './StageRoomView';

export default function DigitalVaultGame({
  bestScore,
  soundEnabled,
  onBestScore,
  onActiveChange,
  visibilityPauseToken,
  onBackToArcade,
}) {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const [difficulty, setDifficulty] = useState('normal');
  const [vaultState, setVaultState] = useState(() => ({
    ...createInitialVaultState('normal'),
    status: 'INTRO',
  }));
  const [countdownNum, setCountdownNum] = useState(3);
  const [stageHintRevealed, setStageHintRevealed] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [fastestTime, setFastestTime] = useState(() => readFastestVaultTime());
  const [savedRun, setSavedRun] = useState(() => readVaultProgress());

  const soundRef = useRef(soundEnabled);
  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const active =
      vaultState.status === 'PLAYING' ||
      vaultState.status === 'PAUSED' ||
      vaultState.status === 'COUNTDOWN';
    onActiveChange(active);
  }, [vaultState.status, onActiveChange]);

  // Auto-pause when browser tab becomes hidden
  useEffect(() => {
    if (visibilityPauseToken > 0 && vaultState.status === 'PLAYING') {
      setVaultState((prev) => ({ ...prev, status: 'PAUSED' }));
    }
  }, [visibilityPauseToken, vaultState.status]);

  // Persist in-progress run safely in localStorage
  useEffect(() => {
    if (vaultState.status === 'PLAYING' || vaultState.status === 'PAUSED') {
      writeVaultProgress(vaultState);
    } else if (vaultState.status === 'VICTORY' || vaultState.status === 'GAME_OVER') {
      clearVaultProgress();
      setSavedRun(null);
    }
  }, [vaultState]);

  // 3-2-1 Start Countdown
  useEffect(() => {
    if (vaultState.status !== 'COUNTDOWN') return;
    if (countdownNum <= 0) {
      setVaultState((prev) => ({ ...prev, status: 'PLAYING' }));
      arcadeSound.start(soundRef.current);
      return;
    }
    arcadeSound.tick(soundRef.current);
    const t = setTimeout(() => setCountdownNum((n) => n - 1), 650);
    return () => clearTimeout(t);
  }, [vaultState.status, countdownNum]);

  // Main escape-room countdown timer
  useEffect(() => {
    if (vaultState.status !== 'PLAYING') return;

    const timer = setInterval(() => {
      setVaultState((prev) => {
        if (prev.status !== 'PLAYING') return prev;
        if (prev.remainingSec <= 1) {
          arcadeSound.gameOver(soundRef.current);
          onBestScore(prev.score);
          return { ...prev, remainingSec: 0, status: 'GAME_OVER' };
        }
        return { ...prev, remainingSec: prev.remainingSec - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [vaultState.status, onBestScore]);

  const puzzleSet = useMemo(
    () => getVaultPuzzleSet(vaultState.difficulty),
    [vaultState.difficulty]
  );
  const currentStage = puzzleSet.stages[vaultState.stageIndex] || puzzleSet.stages[0];

  const startNewMission = useCallback((chosenDiff = difficulty) => {
    clearVaultProgress();
    setSavedRun(null);
    setStageHintRevealed(false);
    setFeedback(null);
    setCountdownNum(3);
    setVaultState({
      ...createInitialVaultState(chosenDiff),
      status: 'COUNTDOWN',
    });
  }, [difficulty]);

  const resumeSavedMission = useCallback(() => {
    if (!savedRun) return;
    setStageHintRevealed(false);
    setFeedback(null);
    setVaultState({ ...savedRun, status: 'PLAYING' });
  }, [savedRun]);

  const handleDiscoverClue = useCallback(
    (clue) => {
      setVaultState((prev) => {
        const res = discoverClueInState(prev, clue);
        if (res.added) {
          arcadeSound.food(soundRef.current);
          onBestScore(res.state.score);
        }
        return res.state;
      });
    },
    [onBestScore]
  );

  const handleUseHint = useCallback(() => {
    setVaultState((prev) => {
      const res = applyHintInState(prev);
      if (res.allowed) {
        setStageHintRevealed(true);
      }
      return res.state;
    });
  }, []);

  const handleSubmitAnswer = useCallback(
    (submission) => {
      const isValid = validateStageSubmission(
        currentStage.id,
        submission,
        vaultState.difficulty
      );

      if (isValid) {
        arcadeSound.correct(soundRef.current);
        setStageHintRevealed(false);
        setFeedback({
          type: 'success',
          message: `Stage ${currentStage.number} unlocked! Advancing...`,
        });

        setVaultState((prev) => {
          const next = completeStageInState(prev, currentStage.id);
          onBestScore(next.score);
          if (next.status === 'VICTORY') {
            const elapsed = next.totalDurationSec - next.remainingSec;
            const fastest = updateFastestVaultTime(elapsed);
            setFastestTime(fastest);
          }
          return next;
        });
      } else {
        arcadeSound.incorrect(soundRef.current);
        setFeedback({
          type: 'error',
          message: 'Incorrect sequence or password (-10 pts). Check your clues and try again.',
        });
        setVaultState((prev) => recordMistakeInState(prev));
      }
    },
    [currentStage.id, currentStage.number, vaultState.difficulty, onBestScore]
  );

  // 1. INTRO & DIFFICULTY SELECTION
  if (vaultState.status === 'INTRO') {
    return (
      <div className="max-w-2xl mx-auto py-4 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6 text-indigo-500" aria-hidden="true" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-indigo-500 font-semibold">
            Digital Escape Room
          </span>
          <h3 className={`font-display font-bold text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
            THE DIGITAL VAULT
          </h3>
          <p className={`text-sm max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            You&apos;re locked inside the system. Think fast. Find the clues across five connected lab stages and unlock the final vault before time expires.
          </p>
        </div>

        {/* Best Stats */}
        {(bestScore > 0 || fastestTime > 0) && (
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <div
              className={`p-3 rounded-xl border text-center ${
                isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="block font-mono text-[10px] uppercase text-slate-500">Best Score</span>
              <span className="font-mono font-bold text-base text-amber-500">{bestScore} pts</span>
            </div>
            <div
              className={`p-3 rounded-xl border text-center ${
                isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="block font-mono text-[10px] uppercase text-slate-500">Fastest Escape</span>
              <span className="font-mono font-bold text-base text-emerald-500">
                {fastestTime > 0 ? formatTimeMMSS(fastestTime) : '—'}
              </span>
            </div>
          </div>
        )}

        {/* Difficulty Picker */}
        <div
          className={`p-4 rounded-2xl border space-y-3 ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 text-center">
            Select Clearance Level
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {Object.values(DIFFICULTY_CONFIG).map((cfg) => {
              const active = difficulty === cfg.id;
              return (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => setDifficulty(cfg.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                      : isDark
                        ? 'bg-white/[0.04] border-white/[0.1] text-slate-200 hover:bg-white/[0.08]'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span className="block font-display font-bold text-sm">{cfg.label}</span>
                  <span className={`block text-[11px] mt-1 ${active ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {cfg.summary}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startNewMission(difficulty)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Enter The Vault</span>
          </button>

          {savedRun && (
            <button
              type="button"
              onClick={resumeSavedMission}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-semibold cursor-pointer ${
                isDark
                  ? 'bg-white/[0.05] border-white/[0.12] text-slate-200 hover:bg-white/[0.1]'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span>Resume Stage {savedRun.stageIndex + 1}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // 2. START COUNTDOWN
  if (vaultState.status === 'COUNTDOWN') {
    return (
      <div className="py-20 text-center space-y-3">
        <span className="font-mono text-xs uppercase tracking-widest text-indigo-500">
          Initializing Lockdown Simulation
        </span>
        <div className={`font-display font-extrabold text-6xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {countdownNum > 0 ? countdownNum : 'GO!'}
        </div>
      </div>
    );
  }

  // 3. VICTORY SCREEN
  if (vaultState.status === 'VICTORY') {
    const elapsedSec = vaultState.totalDurationSec - vaultState.remainingSec;
    return (
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto py-6 text-center space-y-6"
      >
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
          <LockOpen className="w-8 h-8 text-emerald-500" aria-hidden="true" />
        </div>

        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
            Master Vault Unlocked — You Escaped!
          </span>
          <h3 className={`font-display font-bold text-3xl mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <ScoreDisplay value={vaultState.score} suffix=" pts" animate />
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'}`}>
            <span className="block font-mono text-[10px] uppercase text-slate-500">Time</span>
            <span className="font-mono font-bold text-base text-emerald-500">{formatTimeMMSS(elapsedSec)}</span>
          </div>
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'}`}>
            <span className="block font-mono text-[10px] uppercase text-slate-500">Hints</span>
            <span className={`font-mono font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {vaultState.hintsUsed}
            </span>
          </div>
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'}`}>
            <span className="block font-mono text-[10px] uppercase text-slate-500">Mistakes</span>
            <span className="font-mono font-bold text-base text-rose-500">{vaultState.mistakes}</span>
          </div>
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'}`}>
            <span className="block font-mono text-[10px] uppercase text-slate-500">Best</span>
            <span className="font-mono font-bold text-base text-amber-500">
              {Math.max(bestScore, vaultState.score)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startNewMission(vaultState.difficulty)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Play Again</span>
          </button>
          <button
            type="button"
            onClick={onBackToArcade}
            className={`px-5 py-2.5 rounded-xl border text-sm font-medium cursor-pointer ${
              isDark ? 'bg-white/[0.05] border-white/[0.12] text-slate-200' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            Back to Arcade
          </button>
        </div>
      </motion.div>
    );
  }

  // 4. GAME OVER SCREEN
  if (vaultState.status === 'GAME_OVER') {
    return (
      <div className="max-w-lg mx-auto py-8 text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7 text-rose-500" aria-hidden="true" />
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-rose-500 font-semibold">
            Lockdown Timer Expired
          </span>
          <h3 className={`font-display font-bold text-2xl mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Vault Sealed — Score: {vaultState.score} pts
          </h3>
          <p className={`text-xs mt-1 font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Reached Stage {vaultState.stageIndex + 1} of 5 • Mistakes: {vaultState.mistakes}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startNewMission(vaultState.difficulty)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Retry Escape</span>
          </button>
          <button
            type="button"
            onClick={onBackToArcade}
            className={`px-5 py-2.5 rounded-xl border text-sm font-medium cursor-pointer ${
              isDark ? 'bg-white/[0.05] border-white/[0.12] text-slate-200' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            Back to Arcade
          </button>
        </div>
      </div>
    );
  }

  const timerLow = vaultState.remainingSec <= 60;

  return (
    <div className="space-y-5">
      {/* Top Game Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-500 font-semibold">
            Stage {currentStage.number} / 5 • {DIFFICULTY_CONFIG[vaultState.difficulty].label}
          </span>
          <h3 className={`font-display font-bold text-lg sm:text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {currentStage.title}
          </h3>
          <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {currentStage.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono text-xs font-bold ${
              timerLow
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-500'
                : isDark
                  ? 'bg-white/[0.04] border-white/[0.1] text-slate-200'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {formatTimeMMSS(vaultState.remainingSec)}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono text-xs font-bold ${
              isDark
                ? 'bg-white/[0.04] border-white/[0.1] text-amber-300'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            {vaultState.score} pts
          </span>

          <button
            type="button"
            onClick={() =>
              setVaultState((p) => ({
                ...p,
                status: p.status === 'PAUSED' ? 'PLAYING' : 'PAUSED',
              }))
            }
            aria-label={vaultState.status === 'PAUSED' ? 'Resume game' : 'Pause game'}
            className={`p-2 rounded-xl border cursor-pointer ${
              isDark ? 'bg-white/[0.05] border-white/[0.1] text-slate-200' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            {vaultState.status === 'PAUSED' ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => startNewMission(vaultState.difficulty)}
            aria-label="Restart game"
            className={`p-2 rounded-xl border cursor-pointer ${
              isDark ? 'bg-white/[0.05] border-white/[0.1] text-slate-200' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5-Stage Progress Indicator */}
      <div className="grid grid-cols-5 gap-1.5" aria-label="Stage progress">
        {puzzleSet.stages.map((st, idx) => {
          const done = vaultState.completedStages.includes(st.id);
          const current = idx === vaultState.stageIndex;
          return (
            <div
              key={st.id}
              className={`h-2 rounded-full transition-all ${
                done
                  ? 'bg-emerald-500'
                  : current
                    ? 'bg-indigo-600'
                    : isDark
                      ? 'bg-white/[0.1]'
                      : 'bg-slate-200'
              }`}
              title={`Stage ${st.number}: ${st.title}`}
            />
          );
        })}
      </div>

      {/* Pause Overlay or Active 2-Column Workspace */}
      {vaultState.status === 'PAUSED' ? (
        <div
          className={`p-10 rounded-2xl border text-center space-y-4 ${
            isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <h4 className={`font-display font-bold text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Mission Paused
          </h4>
          <p className="text-xs text-slate-500">Timer is stopped. Resume whenever you&apos;re ready.</p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setVaultState((p) => ({ ...p, status: 'PLAYING' }))}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Resume</span>
            </button>
            <button
              type="button"
              onClick={() => startNewMission(vaultState.difficulty)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                isDark ? 'border-white/[0.12] text-slate-200' : 'border-slate-300 text-slate-700'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8">
            <StageRoomView
              stage={currentStage}
              discoveredClues={vaultState.discoveredClues}
              feedback={feedback}
              onDiscoverClue={handleDiscoverClue}
              onSubmitAnswer={handleSubmitAnswer}
            />
          </div>
          <div className="lg:col-span-4">
            <ClueInventory
              discoveredClues={vaultState.discoveredClues}
              hintsUsed={vaultState.hintsUsed}
              maxHints={vaultState.maxHints}
              currentHintText={currentStage.hint}
              stageHintRevealed={stageHintRevealed}
              onUseHint={handleUseHint}
            />
          </div>
        </div>
      )}
    </div>
  );
}
