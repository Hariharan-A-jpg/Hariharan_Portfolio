const STORAGE_KEYS = {
  snakeBest: 'arcade_snake_best_score',
  codeBreakerBest: 'arcade_codebreaker_best_score',
  typingBestWpm: 'arcade_typing_best_wpm',
  soundEnabled: 'arcade_sound_enabled',
};

function isStorageAvailable() {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function readNumberScore(key, fallback = 0) {
  if (!isStorageAvailable()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1_000_000) {
      return fallback;
    }
    return Math.floor(parsed);
  } catch {
    return fallback;
  }
}

export function writeNumberScore(key, value) {
  if (!isStorageAvailable()) return;
  try {
    const num = Math.floor(Number(value));
    if (!Number.isFinite(num) || num < 0 || num > 1_000_000) return;
    window.localStorage.setItem(key, String(num));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function readSoundPreference() {
  if (!isStorageAvailable()) return false;
  try {
    return window.localStorage.getItem(STORAGE_KEYS.soundEnabled) === 'true';
  } catch {
    return false;
  }
}

export function writeSoundPreference(enabled) {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.soundEnabled, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

export function getAllBestScores() {
  return {
    snake: readNumberScore(STORAGE_KEYS.snakeBest, 0),
    codeBreaker: readNumberScore(STORAGE_KEYS.codeBreakerBest, 0),
    typingRush: readNumberScore(STORAGE_KEYS.typingBestWpm, 0),
  };
}

export function updateBestScore(gameId, score) {
  const keyMap = {
    snake: STORAGE_KEYS.snakeBest,
    codeBreaker: STORAGE_KEYS.codeBreakerBest,
    typingRush: STORAGE_KEYS.typingBestWpm,
  };
  const key = keyMap[gameId];
  if (!key) return 0;
  const currentBest = readNumberScore(key, 0);
  const nextVal = Math.floor(Number(score) || 0);
  if (nextVal > currentBest) {
    writeNumberScore(key, nextVal);
    return nextVal;
  }
  return currentBest;
}

export { STORAGE_KEYS };
