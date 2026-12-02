const STORAGE_KEYS = {
  snakeBest: 'arcade_snake_best_score',
  codeBreakerBest: 'arcade_codebreaker_best_score',
  typingBestWpm: 'arcade_typing_best_wpm',
  digitalVaultBest: 'arcade_digital_vault_best_score',
  digitalVaultFastest: 'arcade_digital_vault_fastest_sec',
  digitalVaultProgress: 'arcade_digital_vault_progress',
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
    digitalVault: readNumberScore(STORAGE_KEYS.digitalVaultBest, 0),
  };
}

export function updateBestScore(gameId, score) {
  const keyMap = {
    snake: STORAGE_KEYS.snakeBest,
    codeBreaker: STORAGE_KEYS.codeBreakerBest,
    typingRush: STORAGE_KEYS.typingBestWpm,
    digitalVault: STORAGE_KEYS.digitalVaultBest,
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

export function readFastestVaultTime() {
  return readNumberScore(STORAGE_KEYS.digitalVaultFastest, 0);
}

export function updateFastestVaultTime(elapsedSeconds) {
  const sec = Math.floor(Number(elapsedSeconds));
  if (!Number.isFinite(sec) || sec <= 0) return readFastestVaultTime();
  const current = readFastestVaultTime();
  if (current === 0 || sec < current) {
    writeNumberScore(STORAGE_KEYS.digitalVaultFastest, sec);
    return sec;
  }
  return current;
}

export function readVaultProgress() {
  if (!isStorageAvailable()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.digitalVaultProgress);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (typeof parsed.stageIndex !== 'number' || typeof parsed.remainingSec !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeVaultProgress(state) {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.digitalVaultProgress, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function clearVaultProgress() {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEYS.digitalVaultProgress);
  } catch {
    // Ignore storage errors
  }
}

export { STORAGE_KEYS };
