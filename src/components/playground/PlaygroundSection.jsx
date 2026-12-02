import React, { useState, useCallback, lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Gamepad2, Play, Trophy, Terminal, Keyboard, Zap, Sparkles, Lock } from 'lucide-react';
import { useTheme } from '../../context/themeContext';
import AnimatedSection from '../animations/AnimatedSection';
import SoundToggle from './SoundToggle';
import GameModal from './GameModal';
import {
  getAllBestScores,
  updateBestScore,
  readSoundPreference,
  writeSoundPreference,
} from '../../utils/arcadeStorage';

const SnakeGame = lazy(() => import('./games/SnakeGame'));
const CodeBreakerGame = lazy(() => import('./games/CodeBreakerGame'));
const TypingRushGame = lazy(() => import('./games/TypingRushGame'));
const DigitalVaultGame = lazy(() => import('./games/digitalVault/DigitalVaultGame'));

const GAMES = [
  {
    id: 'snake',
    number: '01',
    title: 'Snake Reloaded',
    description: 'Classic arcade survival.',
    tag: 'REFLEX CHALLENGE.',
    metricLabel: 'Best Score',
    metricSuffix: ' pts',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    pillBg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    pillBgDark: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
    buttonClass: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20',
    icon: Zap,
  },
  {
    id: 'codeBreaker',
    number: '02',
    title: 'Code Breaker',
    description: 'Find bugs. Solve code puzzles.',
    tag: 'DEVELOPER CHALLENGE.',
    metricLabel: 'Best Score',
    metricSuffix: ' pts',
    accentText: 'text-indigo-600 dark:text-indigo-400',
    pillBg: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    pillBgDark: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300',
    buttonClass: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20',
    icon: Terminal,
  },
  {
    id: 'typingRush',
    number: '03',
    title: 'Typing Rush',
    description: 'Type fast. Beat the clock.',
    tag: 'SPEED CHALLENGE.',
    metricLabel: 'Best Speed',
    metricSuffix: ' WPM',
    accentText: 'text-sky-600 dark:text-sky-400',
    pillBg: 'bg-sky-50 border-sky-200 text-sky-700',
    pillBgDark: 'bg-sky-500/10 border-sky-500/30 text-sky-300',
    buttonClass: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-500/20',
    icon: Keyboard,
  },
  {
    id: 'digitalVault',
    number: '04',
    title: 'The Digital Vault',
    description: 'Find clues. Escape the system.',
    tag: 'ESCAPE CHALLENGE.',
    metricLabel: 'Best Score',
    metricSuffix: ' pts',
    accentText: 'text-violet-600 dark:text-violet-400',
    pillBg: 'bg-violet-50 border-violet-200 text-violet-700',
    pillBgDark: 'bg-violet-500/10 border-violet-500/30 text-violet-300',
    buttonClass: 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-500/20',
    icon: Lock,
  },
];

function CardArtwork({ gameId, isDark }) {
  if (gameId === 'snake') {
    return (
      <div
        className={`relative h-32 rounded-xl border overflow-hidden p-3 flex items-center justify-center ${
          isDark
            ? 'bg-[#0B1317] border-emerald-500/20'
            : 'bg-slate-50 border-slate-200/90'
        }`}
        aria-hidden="true"
      >
        {/* Subtle pixel grid */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(16,185,129,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.12) 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }}
        />
        {/* Pixel Snake SVG */}
        <svg viewBox="0 0 180 70" className="relative w-44 h-16">
          <rect x="20" y="38" width="14" height="14" rx="3" fill="#10b981" opacity="0.45" />
          <rect x="36" y="38" width="14" height="14" rx="3" fill="#10b981" opacity="0.6" />
          <rect x="52" y="38" width="14" height="14" rx="3" fill="#10b981" opacity="0.75" />
          <rect x="52" y="22" width="14" height="14" rx="3" fill="#10b981" opacity="0.88" />
          <rect x="68" y="22" width="14" height="14" rx="3" fill="#059669" />
          <rect x="84" y="22" width="16" height="14" rx="4" fill="#047857" />
          <circle cx="95" cy="26" r="1.8" fill="#ffffff" />
          <circle cx="95" cy="32" r="1.8" fill="#ffffff" />
          {/* Food pixel */}
          <rect x="136" y="23" width="12" height="12" rx="3" fill="#f43f5e" />
          <rect x="139" y="26" width="4" height="4" rx="1" fill="#fda4af" />
        </svg>
      </div>
    );
  }

  if (gameId === 'codeBreaker') {
    return (
      <div
        className={`relative h-32 rounded-xl border overflow-hidden p-3 flex flex-col justify-center ${
          isDark
            ? 'bg-[#0B1317] border-indigo-500/20'
            : 'bg-slate-900 border-slate-800'
        }`}
        aria-hidden="true"
      >
        <div className="flex items-center gap-1.5 mb-2">
          <span className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="ml-auto font-mono text-[9px] text-slate-400">bug_hunt.js</span>
        </div>
        <div className="font-mono text-[10px] leading-relaxed text-slate-300 space-y-0.5">
          <div>
            <span className="text-indigo-400">if</span> (role <span className="px-1 rounded bg-rose-500/25 text-rose-300 border border-rose-500/40">==</span> false) {'{'}
          </div>
          <div className="pl-3 text-emerald-300">// fix: use strict ===</div>
          <div>{'}'}</div>
        </div>
      </div>
    );
  }

  if (gameId === 'digitalVault') {
    return (
      <div
        className={`relative h-32 rounded-xl border overflow-hidden p-3 flex items-center justify-between gap-3 ${
          isDark
            ? 'bg-[#0B1317] border-violet-500/20'
            : 'bg-slate-50 border-slate-200/90'
        }`}
        aria-hidden="true"
      >
        <div className="flex flex-col gap-1.5 font-mono text-[10px]">
          <span className={isDark ? 'text-violet-300' : 'text-violet-700'}>STAGE 01 → 05</span>
          <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>PIN: 42••</span>
          <span className="text-emerald-600 dark:text-emerald-400">VAULT: LOCKED</span>
        </div>
        <div
          className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center ${
            isDark
              ? 'border-violet-500/40 bg-violet-500/10 text-violet-300'
              : 'border-violet-200 bg-white text-violet-600 shadow-2xs'
          }`}
        >
          <Lock className="w-7 h-7" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative h-32 rounded-xl border overflow-hidden p-3 flex flex-col justify-between ${
        isDark
          ? 'bg-[#0B1317] border-sky-500/20'
          : 'bg-slate-50 border-slate-200/90'
      }`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className={isDark ? 'text-sky-300' : 'text-sky-700'}>00:30s</span>
        <span className={`px-1.5 py-0.5 rounded ${isDark ? 'bg-sky-500/20 text-sky-300' : 'bg-sky-100 text-sky-700'}`}>
          92 WPM
        </span>
      </div>
      <div className="font-mono text-xs tracking-tight leading-snug">
        <span className="text-emerald-600 dark:text-emerald-400">const speed = </span>
        <span className={`border-b-2 border-indigo-500 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          fast
        </span>
        <span className="text-slate-400">();</span>
      </div>
      <div className="grid grid-cols-6 gap-1">
        {['Q', 'W', 'E', 'R', 'T', 'Y'].map((key) => (
          <div
            key={key}
            className={`text-center py-1 rounded text-[9px] font-mono border ${
              key === 'R'
                ? 'bg-sky-600 text-white border-sky-600'
                : isDark
                  ? 'bg-white/[0.04] border-white/[0.1] text-slate-400'
                  : 'bg-white border-slate-200 text-slate-600 shadow-2xs'
            }`}
          >
            {key}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PlaygroundSection() {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const [bestScores, setBestScores] = useState(() => getAllBestScores());
  const [soundEnabled, setSoundEnabled] = useState(() => readSoundPreference());
  const [activeGameId, setActiveGameId] = useState(null);
  const [hasActiveProgress, setHasActiveProgress] = useState(false);
  const [visibilityPauseToken, setVisibilityPauseToken] = useState(0);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      writeSoundPreference(next);
      return next;
    });
  }, []);

  const handleScoreUpdate = useCallback((gameId, score) => {
    const updated = updateBestScore(gameId, score);
    setBestScores((prev) => ({
      ...prev,
      [gameId]: Math.max(prev[gameId] || 0, updated),
    }));
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveGameId(null);
    setHasActiveProgress(false);
  }, []);

  const activeGameMeta = GAMES.find((g) => g.id === activeGameId) || null;

  return (
    <section id="playground" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-14">
          <div
            className={`inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${
              isDark
                ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-300'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700'
            }`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!shouldReduceMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ARCADE ZONE / 001</span>
          </div>

          <h2
            className={`font-display font-extrabold text-3xl sm:text-5xl tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            READY PLAYER ONE?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-sky-500">
              LET&apos;S PLAY.
            </span>
          </h2>

          <p
            className={`font-display font-semibold text-base sm:text-lg mt-3 ${
              isDark ? 'text-slate-200' : 'text-slate-800'
            }`}
          >
            Three challenges. One player. Endless fun.
          </p>

          <p
            className={`text-sm sm:text-base mt-2 max-w-xl mx-auto ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Take a break from scrolling. Challenge yourself with a few games built for curious minds.
          </p>

          <div className="mt-5 flex items-center justify-center gap-3">
            <SoundToggle enabled={soundEnabled} onToggle={handleToggleSound} />
          </div>

          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-sky-500 mx-auto mt-6 rounded-full" />
        </AnimatedSection>

        {/* Game Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {GAMES.map((game, index) => {
            const Icon = game.icon;
            const bestVal = bestScores[game.id] || 0;

            return (
              <motion.article
                key={game.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Top Row: Index + Tag */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider border ${
                        isDark ? game.pillBgDark : game.pillBg
                      }`}
                    >
                      <Icon className="w-3 h-3" aria-hidden="true" />
                      {game.tag}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isDark ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      #{game.number}
                    </span>
                  </div>

                  {/* Card Artwork */}
                  <CardArtwork gameId={game.id} isDark={isDark} />

                  {/* Title & Description */}
                  <div>
                    <h3
                      className={`font-display font-bold text-xl tracking-tight ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {game.title}
                    </h3>
                    <p
                      className={`text-sm mt-1 ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {game.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Best Score + Play CTA */}
                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between gap-3 ${
                    isDark ? 'border-white/[0.08]' : 'border-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                    <div>
                      <span
                        className={`block text-[10px] font-mono uppercase tracking-wider ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {game.metricLabel}
                      </span>
                      <span
                        className={`font-mono font-bold text-sm tabular-nums ${
                          isDark ? 'text-slate-100' : 'text-slate-900'
                        }`}
                      >
                        {bestVal > 0 ? `${bestVal}${game.metricSuffix}` : '—'}
                      </span>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                    onClick={() => setActiveGameId(game.id)}
                    aria-label={`Play ${game.title}`}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 ${game.buttonClass}`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Play</span>
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Subtle Arcade Footer Note */}
        <div
          className={`mt-8 flex items-center justify-center gap-2 text-xs font-mono ${
            isDark ? 'text-slate-500' : 'text-slate-500'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
          <span>High scores are saved locally in your browser. Zero tracking, zero sign-up.</span>
        </div>
      </div>

      {/* Dedicated Game Modal */}
      <GameModal
        gameMeta={activeGameMeta}
        onClose={handleCloseModal}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        hasActiveProgress={hasActiveProgress}
        onVisibilityPause={() => setVisibilityPauseToken((t) => t + 1)}
      >
        <Suspense
          fallback={
            <div className="py-16 text-center font-mono text-sm text-slate-500">
              Loading arcade module...
            </div>
          }
        >
          {activeGameId === 'snake' && (
            <SnakeGame
              bestScore={bestScores.snake}
              soundEnabled={soundEnabled}
              onBestScore={(score) => handleScoreUpdate('snake', score)}
              onActiveChange={setHasActiveProgress}
              visibilityPauseToken={visibilityPauseToken}
              onBackToArcade={handleCloseModal}
            />
          )}
          {activeGameId === 'codeBreaker' && (
            <CodeBreakerGame
              bestScore={bestScores.codeBreaker}
              soundEnabled={soundEnabled}
              onBestScore={(score) => handleScoreUpdate('codeBreaker', score)}
              onActiveChange={setHasActiveProgress}
              visibilityPauseToken={visibilityPauseToken}
              onBackToArcade={handleCloseModal}
            />
          )}
          {activeGameId === 'typingRush' && (
            <TypingRushGame
              bestWpm={bestScores.typingRush}
              soundEnabled={soundEnabled}
              onBestWpm={(wpm) => handleScoreUpdate('typingRush', wpm)}
              onActiveChange={setHasActiveProgress}
              visibilityPauseToken={visibilityPauseToken}
              onBackToArcade={handleCloseModal}
            />
          )}
          {activeGameId === 'digitalVault' && (
            <DigitalVaultGame
              bestScore={bestScores.digitalVault}
              soundEnabled={soundEnabled}
              onBestScore={(score) => handleScoreUpdate('digitalVault', score)}
              onActiveChange={setHasActiveProgress}
              visibilityPauseToken={visibilityPauseToken}
              onBackToArcade={handleCloseModal}
            />
          )}
        </Suspense>
      </GameModal>
    </section>
  );
}
