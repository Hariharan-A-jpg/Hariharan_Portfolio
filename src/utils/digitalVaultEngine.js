import { DIFFICULTY_CONFIG, SCORING_RULES, getVaultPuzzleSet } from '../data/digitalVaultConfig';

export function createInitialVaultState(difficulty = 'normal') {
  const cfg = DIFFICULTY_CONFIG[difficulty] || DIFFICULTY_CONFIG.normal;
  return {
    difficulty: cfg.id,
    stageIndex: 0,
    remainingSec: cfg.durationSec,
    totalDurationSec: cfg.durationSec,
    discoveredClues: [], // array of { id, label }
    completedStages: [], // array of stage ids
    hintsUsed: 0,
    hintsUsedInCurrentStage: false,
    maxHints: cfg.maxHints,
    mistakes: 0,
    score: 0,
    status: 'PLAYING', // INTRO | COUNTDOWN | PLAYING | PAUSED | VICTORY | GAME_OVER
  };
}

export function discoverClueInState(state, clue) {
  if (!clue || !clue.id) return { state, added: false };
  if (state.discoveredClues.some((c) => c.id === clue.id)) {
    return { state, added: false };
  }
  return {
    added: true,
    state: {
      ...state,
      discoveredClues: [...state.discoveredClues, { id: clue.id, label: clue.label }],
      score: state.score + SCORING_RULES.clueDiscovered,
    },
  };
}

export function applyHintInState(state) {
  if (state.hintsUsed >= state.maxHints) {
    return { state, allowed: false };
  }
  return {
    allowed: true,
    state: {
      ...state,
      hintsUsed: state.hintsUsed + 1,
      hintsUsedInCurrentStage: true,
      score: Math.max(0, state.score + SCORING_RULES.hintPenalty),
    },
  };
}

export function recordMistakeInState(state) {
  return {
    ...state,
    mistakes: state.mistakes + 1,
    score: Math.max(0, state.score + SCORING_RULES.mistakePenalty),
  };
}

export function validateStageSubmission(stageId, submission, difficulty = 'normal') {
  const puzzleSet = getVaultPuzzleSet(difficulty);
  const stage = puzzleSet.stages.find((s) => s.id === stageId);
  if (!stage) return false;

  if (stageId === 'grid') {
    if (!Array.isArray(submission) || submission.length !== stage.answer.length) {
      return false;
    }
    return stage.answer.every((val, idx) => submission[idx] === val);
  }

  const normalized = String(submission || '').trim().toUpperCase();
  return normalized === String(stage.answer).trim().toUpperCase();
}

export function completeStageInState(state, stageId) {
  if (state.completedStages.includes(stageId)) {
    return state;
  }

  const puzzleSet = getVaultPuzzleSet(state.difficulty);
  const isFinalStage = state.stageIndex >= puzzleSet.stages.length - 1;
  const noHintBonus = state.hintsUsedInCurrentStage ? 0 : SCORING_RULES.noHintStageBonus;
  const completionBonus = isFinalStage ? SCORING_RULES.gameCompleteBonus : 0;

  return {
    ...state,
    completedStages: [...state.completedStages, stageId],
    stageIndex: isFinalStage ? state.stageIndex : state.stageIndex + 1,
    hintsUsedInCurrentStage: false,
    score: state.score + SCORING_RULES.stageComplete + noHintBonus + completionBonus,
    status: isFinalStage ? 'VICTORY' : state.status,
  };
}

export function formatTimeMMSS(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
