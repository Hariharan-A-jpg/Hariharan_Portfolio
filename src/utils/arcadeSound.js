// Lightweight, zero-dependency Web Audio API retro arcade sound synthesizer.
// Disabled by default and never autoplays until explicitly enabled by the visitor.

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'square', volume = 0.06, delay = 0) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Gracefully ignore audio errors
  }
}

export const arcadeSound = {
  start(enabled) {
    if (!enabled) return;
    playTone(440, 0.08, 'square', 0.05, 0);
    playTone(554.37, 0.08, 'square', 0.05, 0.07);
    playTone(659.25, 0.14, 'square', 0.05, 0.14);
  },
  food(enabled) {
    if (!enabled) return;
    playTone(587.33, 0.06, 'square', 0.045, 0);
    playTone(880, 0.09, 'square', 0.045, 0.05);
  },
  correct(enabled) {
    if (!enabled) return;
    playTone(523.25, 0.08, 'triangle', 0.07, 0);
    playTone(659.25, 0.08, 'triangle', 0.07, 0.07);
    playTone(783.99, 0.14, 'triangle', 0.07, 0.14);
  },
  incorrect(enabled) {
    if (!enabled) return;
    playTone(220, 0.12, 'sawtooth', 0.045, 0);
    playTone(164.81, 0.18, 'sawtooth', 0.045, 0.1);
  },
  tick(enabled) {
    if (!enabled) return;
    playTone(740, 0.04, 'sine', 0.035, 0);
  },
  gameOver(enabled) {
    if (!enabled) return;
    playTone(392, 0.12, 'sawtooth', 0.05, 0);
    playTone(349.23, 0.12, 'sawtooth', 0.05, 0.11);
    playTone(329.63, 0.12, 'sawtooth', 0.05, 0.22);
    playTone(261.63, 0.28, 'sawtooth', 0.05, 0.33);
  },
};
