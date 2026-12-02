import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Trophy,
  Zap,
} from 'lucide-react';
import { useTheme } from '../../../context/themeContext';
import { arcadeSound } from '../../../utils/arcadeSound';
import ScoreDisplay from '../ScoreDisplay';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];
const INITIAL_DIR = { x: 1, y: 0 };

function getRandomFood(snake) {
  const occupied = new Set(snake.map((seg) => `${seg.x},${seg.y}`));
  const freeCells = [];
  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (!occupied.has(`${x},${y}`)) {
        freeCells.push({ x, y });
      }
    }
  }
  if (freeCells.length === 0) return { x: 0, y: 0 };
  return freeCells[Math.floor(Math.random() * freeCells.length)];
}

export default function SnakeGame({
  bestScore,
  soundEnabled,
  onBestScore,
  onActiveChange,
  visibilityPauseToken,
  onBackToArcade,
}) {
  const { isDark } = useTheme();
  const canvasRef = useRef(null);
  const touchStartRef = useRef(null);

  const [gameState, setGameState] = useState('IDLE'); // IDLE | PLAYING | PAUSED | GAME_OVER
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);

  const stateRef = useRef({
    status: 'IDLE',
    snake: [...INITIAL_SNAKE],
    dir: { ...INITIAL_DIR },
    dirQueue: [],
    food: { x: 15, y: 10 },
    score: 0,
    level: 1,
    lastTick: 0,
  });

  const soundRef = useRef(soundEnabled);
  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    onActiveChange(gameState === 'PLAYING' || gameState === 'PAUSED');
  }, [gameState, onActiveChange]);

  // Auto-pause if tab becomes hidden
  useEffect(() => {
    if (visibilityPauseToken > 0 && stateRef.current.status === 'PLAYING') {
      stateRef.current.status = 'PAUSED';
      setGameState('PAUSED');
    }
  }, [visibilityPauseToken]);

  const drawBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const displaySize = canvas.clientWidth || 360;
    const targetPx = Math.floor(displaySize * dpr);

    if (canvas.width !== targetPx || canvas.height !== targetPx) {
      canvas.width = targetPx;
      canvas.height = targetPx;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const cell = displaySize / GRID_SIZE;
    const { snake, food } = stateRef.current;

    // Background
    ctx.fillStyle = isDark ? '#0B1317' : '#f8fafc';
    ctx.fillRect(0, 0, displaySize, displaySize);

    // Subtle grid lines
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(15, 23, 42, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID_SIZE; i += 1) {
      const pos = Math.floor(i * cell) + 0.5;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, displaySize);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(displaySize, pos);
      ctx.stroke();
    }

    // Food
    const fx = food.x * cell + cell * 0.14;
    const fy = food.y * cell + cell * 0.14;
    const fSize = cell * 0.72;
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.roundRect(fx, fy, fSize, fSize, Math.max(3, cell * 0.22));
    ctx.fill();

    // Food highlight pixel
    ctx.fillStyle = '#fda4af';
    ctx.fillRect(fx + fSize * 0.2, fy + fSize * 0.2, fSize * 0.26, fSize * 0.26);

    // Snake segments
    for (let i = snake.length - 1; i >= 0; i -= 1) {
      const seg = snake[i];
      const pad = i === 0 ? cell * 0.08 : cell * 0.11;
      const sx = seg.x * cell + pad;
      const sy = seg.y * cell + pad;
      const sSize = cell - pad * 2;

      if (i === 0) {
        ctx.fillStyle = '#059669';
      } else {
        const fade = Math.max(0.42, 1 - (i / Math.max(snake.length, 10)) * 0.52);
        ctx.fillStyle = `rgba(16, 185, 129, ${fade.toFixed(2)})`;
      }

      ctx.beginPath();
      ctx.roundRect(sx, sy, sSize, sSize, Math.max(3, cell * 0.24));
      ctx.fill();

      // Eyes on head
      if (i === 0) {
        ctx.fillStyle = '#ffffff';
        const eyeSize = Math.max(2, cell * 0.14);
        const dir = stateRef.current.dir;
        let e1x = sx + sSize * 0.62;
        let e1y = sy + sSize * 0.22;
        let e2x = sx + sSize * 0.62;
        let e2y = sy + sSize * 0.62;

        if (dir.x === -1) {
          e1x = sx + sSize * 0.22;
          e2x = sx + sSize * 0.22;
        } else if (dir.y === -1) {
          e1x = sx + sSize * 0.22;
          e1y = sy + sSize * 0.22;
          e2x = sx + sSize * 0.62;
          e2y = sy + sSize * 0.22;
        } else if (dir.y === 1) {
          e1x = sx + sSize * 0.22;
          e1y = sy + sSize * 0.62;
          e2x = sx + sSize * 0.62;
          e2y = sy + sSize * 0.62;
        }

        ctx.fillRect(e1x, e1y, eyeSize, eyeSize);
        ctx.fillRect(e2x, e2y, eyeSize, eyeSize);
      }
    }

    ctx.restore();
  }, [isDark]);

  const startNewGame = useCallback(() => {
    const startSnake = INITIAL_SNAKE.map((s) => ({ ...s }));
    stateRef.current = {
      status: 'PLAYING',
      snake: startSnake,
      dir: { ...INITIAL_DIR },
      dirQueue: [],
      food: getRandomFood(startSnake),
      score: 0,
      level: 1,
      lastTick: performance.now(),
    };
    setScore(0);
    setLevel(1);
    setGameState('PLAYING');
    arcadeSound.start(soundRef.current);
    drawBoard();
  }, [drawBoard]);

  const togglePause = useCallback(() => {
    const curr = stateRef.current.status;
    if (curr === 'PLAYING') {
      stateRef.current.status = 'PAUSED';
      setGameState('PAUSED');
    } else if (curr === 'PAUSED') {
      stateRef.current.status = 'PLAYING';
      stateRef.current.lastTick = performance.now();
      setGameState('PLAYING');
    }
  }, []);

  const queueDirection = useCallback((nextDir) => {
    const st = stateRef.current;
    if (st.status !== 'PLAYING') return;

    const lastPlanned = st.dirQueue.length > 0 ? st.dirQueue[st.dirQueue.length - 1] : st.dir;
    // Prevent 180-degree reversal or duplicate consecutive inputs
    if (
      (nextDir.x === -lastPlanned.x && nextDir.y === -lastPlanned.y) ||
      (nextDir.x === lastPlanned.x && nextDir.y === lastPlanned.y)
    ) {
      return;
    }

    if (st.dirQueue.length < 2) {
      st.dirQueue.push(nextDir);
    }
  }, []);

  // Main requestAnimationFrame loop
  useEffect(() => {
    let rafId = null;

    const loop = (now) => {
      const st = stateRef.current;

      if (st.status === 'PLAYING') {
        const stepMs = Math.max(68, 155 - (st.level - 1) * 11);
        if (now - st.lastTick >= stepMs) {
          st.lastTick = now;

          if (st.dirQueue.length > 0) {
            st.dir = st.dirQueue.shift();
          }

          const head = st.snake[0];
          const nextHead = { x: head.x + st.dir.x, y: head.y + st.dir.y };
          const willEat = nextHead.x === st.food.x && nextHead.y === st.food.y;

          // Wall collision
          const hitWall =
            nextHead.x < 0 ||
            nextHead.x >= GRID_SIZE ||
            nextHead.y < 0 ||
            nextHead.y >= GRID_SIZE;

          // Self collision (tail vacates unless eating)
          const bodyToCheck = willEat ? st.snake : st.snake.slice(0, -1);
          const hitSelf = bodyToCheck.some((seg) => seg.x === nextHead.x && seg.y === nextHead.y);

          if (hitWall || hitSelf) {
            st.status = 'GAME_OVER';
            setGameState('GAME_OVER');
            arcadeSound.gameOver(soundRef.current);
            onBestScore(st.score);
          } else {
            const nextSnake = [nextHead, ...st.snake];
            if (!willEat) {
              nextSnake.pop();
            } else {
              st.score += 10;
              st.level = 1 + Math.floor(st.score / 50);
              st.food = getRandomFood(nextSnake);
              setScore(st.score);
              setLevel(st.level);
              arcadeSound.food(soundRef.current);
              onBestScore(st.score);
            }
            st.snake = nextSnake;
          }
          drawBoard();
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    drawBoard();
    rafId = requestAnimationFrame(loop);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [drawBoard, onBestScore]);

  // Keyboard controls (Arrow keys + WASD + Space/P to pause)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        if (stateRef.current.status === 'PLAYING' || stateRef.current.status === 'PAUSED') {
          e.preventDefault();
        }
      }

      if (key === 'arrowup' || key === 'w') queueDirection({ x: 0, y: -1 });
      else if (key === 'arrowdown' || key === 's') queueDirection({ x: 0, y: 1 });
      else if (key === 'arrowleft' || key === 'a') queueDirection({ x: -1, y: 0 });
      else if (key === 'arrowright' || key === 'd') queueDirection({ x: 1, y: 0 });
      else if (key === 'p' || key === ' ') {
        if (stateRef.current.status === 'PLAYING' || stateRef.current.status === 'PAUSED') {
          togglePause();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [queueDirection, togglePause]);

  // Touch swipe handlers on canvas
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchMove = (e) => {
    if (stateRef.current.status === 'PLAYING') {
      e.preventDefault();
    }
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      queueDirection(dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 });
    } else {
      queueDirection(dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 });
    }
  };

  return (
    <div className="space-y-5">
      {/* Top HUD */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Score
          </span>
          <ScoreDisplay
            value={score}
            className={`text-lg sm:text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}
          />
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Level
          </span>
          <span className="font-mono text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">
            LV.{level}
          </span>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
            <Trophy className="w-3 h-3 text-amber-500" aria-hidden="true" />
            Best
          </span>
          <ScoreDisplay
            value={Math.max(bestScore, score)}
            className={`text-lg sm:text-xl font-bold ${isDark ? 'text-amber-300' : 'text-slate-900'}`}
          />
        </div>
      </div>

      {/* Board + Controls Layout */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
        {/* Game Canvas Wrapper */}
        <div className="relative w-full max-w-[380px] aspect-square rounded-2xl border overflow-hidden shadow-sm select-none touch-none border-slate-200 dark:border-white/[0.12]">
          <canvas
            ref={canvasRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            aria-label="Snake Reloaded game board"
            className="w-full h-full block touch-none"
          />

          {/* IDLE Overlay */}
          {gameState === 'IDLE' && (
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center backdrop-blur-xs ${
                isDark ? 'bg-[#0B1317]/85 text-white' : 'bg-white/90 text-slate-900'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-3">
                <Zap className="w-6 h-6 text-emerald-500" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-xl">Snake Reloaded</h3>
              <p className={`text-xs sm:text-sm mt-1.5 max-w-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Use Arrow keys, WASD, swipe, or the touch pad to collect food. Speed rises every 50 points.
              </p>
              <button
                type="button"
                onClick={startNewGame}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Start Game</span>
              </button>
            </div>
          )}

          {/* PAUSED Overlay */}
          {gameState === 'PAUSED' && (
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm ${
                isDark ? 'bg-[#0B1317]/85 text-white' : 'bg-white/88 text-slate-900'
              }`}
            >
              <h3 className="font-display font-bold text-xl">Game Paused</h3>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Press Space, P, or Resume to continue.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePause}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Resume</span>
                </button>
                <button
                  type="button"
                  onClick={startNewGame}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-medium cursor-pointer ${
                    isDark
                      ? 'bg-white/[0.06] border-white/[0.12] text-slate-200 hover:bg-white/[0.12]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restart</span>
                </button>
              </div>
            </div>
          )}

          {/* GAME OVER Overlay */}
          {gameState === 'GAME_OVER' && (
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm ${
                isDark ? 'bg-[#0B1317]/90 text-white' : 'bg-white/92 text-slate-900'
              }`}
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-rose-500 font-semibold">
                Game Over
              </span>
              <h3 className="font-display font-bold text-2xl mt-1">
                Final Score: <ScoreDisplay value={score} animate />
              </h3>
              <p className={`text-xs mt-1 font-mono ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Best Score: {Math.max(bestScore, score)} pts • Reached LV.{level}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={startNewGame}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play Again</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToArcade}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-medium cursor-pointer ${
                    isDark
                      ? 'bg-white/[0.05] border-white/[0.12] text-slate-200 hover:bg-white/[0.1]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Back to Arcade
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Action & Touch Controls */}
        <div className="w-full max-w-[380px] lg:w-64 flex flex-col items-center gap-4">
          {/* Pause / Restart Row */}
          <div className="flex items-center gap-2 w-full">
            <button
              type="button"
              disabled={gameState === 'IDLE' || gameState === 'GAME_OVER'}
              onClick={togglePause}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                isDark
                  ? 'bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.1] text-slate-200'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              {gameState === 'PAUSED' ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={startNewGame}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                isDark
                  ? 'bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.1] text-slate-200'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restart</span>
            </button>
          </div>

          {/* Touch-Friendly D-Pad */}
          <div
            className={`w-full p-4 rounded-2xl border flex flex-col items-center gap-2 select-none touch-none ${
              isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
            aria-label="Directional touch controls"
          >
            <button
              type="button"
              onClick={() => queueDirection({ x: 0, y: -1 })}
              aria-label="Move Up"
              className={`w-14 h-12 rounded-xl border flex items-center justify-center active:scale-95 transition-transform cursor-pointer ${
                isDark
                  ? 'bg-white/[0.06] border-white/[0.12] text-white hover:bg-white/[0.12]'
                  : 'bg-white border-slate-200 text-slate-800 shadow-2xs hover:bg-slate-100'
              }`}
            >
              <ArrowUp className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => queueDirection({ x: -1, y: 0 })}
                aria-label="Move Left"
                className={`w-14 h-12 rounded-xl border flex items-center justify-center active:scale-95 transition-transform cursor-pointer ${
                  isDark
                    ? 'bg-white/[0.06] border-white/[0.12] text-white hover:bg-white/[0.12]'
                    : 'bg-white border-slate-200 text-slate-800 shadow-2xs hover:bg-slate-100'
                }`}
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => queueDirection({ x: 0, y: 1 })}
                aria-label="Move Down"
                className={`w-14 h-12 rounded-xl border flex items-center justify-center active:scale-95 transition-transform cursor-pointer ${
                  isDark
                    ? 'bg-white/[0.06] border-white/[0.12] text-white hover:bg-white/[0.12]'
                    : 'bg-white border-slate-200 text-slate-800 shadow-2xs hover:bg-slate-100'
                }`}
              >
                <ArrowDown className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => queueDirection({ x: 1, y: 0 })}
                aria-label="Move Right"
                className={`w-14 h-12 rounded-xl border flex items-center justify-center active:scale-95 transition-transform cursor-pointer ${
                  isDark
                    ? 'bg-white/[0.06] border-white/[0.12] text-white hover:bg-white/[0.12]'
                    : 'bg-white border-slate-200 text-slate-800 shadow-2xs hover:bg-slate-100'
                }`}
              >
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <span className="font-mono text-[10px] text-slate-500 mt-1">
              WASD / Arrows / Swipe supported
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
