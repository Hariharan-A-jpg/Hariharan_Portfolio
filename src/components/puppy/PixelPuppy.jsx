import React, { useState, useEffect } from 'react';
import PuppySprite from './PuppySprite';
import useCursorFollower from './useCursorFollower';
import { useTheme } from '../../context/themeContext';

export default function PixelPuppy() {
  const [isEnabled, setIsEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pixel_puppy_enabled');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });

  const { isDark } = useTheme();

  // Save preference
  useEffect(() => {
    localStorage.setItem('pixel_puppy_enabled', isEnabled.toString());
  }, [isEnabled]);

  const {
    containerRef,
    puppyState,
    pawPrints,
    hearts,
    sleepingZs,
  } = useCursorFollower({ isEnabled });

  // Do not render anything if disabled
  return (
    <>
      {/* Discreet Companion Toggle Button (Bottom Left) */}
      <div className="fixed bottom-5 left-5 z-40 select-none">
        <button
          type="button"
          onClick={() => setIsEnabled((prev) => !prev)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-mono transition-all duration-200 cursor-pointer shadow-sm backdrop-blur-md ${
            isEnabled
              ? isDark
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20'
                : 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
              : isDark
                ? 'bg-white/[0.04] border-white/[0.08] text-slate-500 hover:text-slate-300'
                : 'bg-white/80 border-slate-200 text-slate-500 hover:text-slate-800'
          }`}
          title={isEnabled ? "Click to hide Pixel Puppy" : "Click to bring Pixel Puppy back"}
          aria-label={isEnabled ? "Hide Pixel Puppy cursor companion" : "Show Pixel Puppy cursor companion"}
        >
          <span className="text-xs">🐕</span>
          <span className="hidden sm:inline font-medium">
            {isEnabled ? 'Puppy On' : 'Puppy Off'}
          </span>
        </button>
      </div>

      {/* Main Overlay Follower (Strictly pointer-events-none) */}
      {isEnabled && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none overflow-hidden z-35 select-none"
        >
          {/* Paw Prints Trail */}
          {pawPrints.map((paw) => (
            <div
              key={paw.id}
              className="absolute pointer-events-none"
              style={{
                left: paw.x,
                top: paw.y,
                animation: 'fade-out 2.4s forwards ease-out',
              }}
            >
              <svg width="6" height="6" viewBox="0 0 4 4" shapeRendering="crispEdges">
                <rect x="1" y="2" width="2" height="2" fill={isDark ? '#e2e8f0' : '#475569'} opacity="0.35" />
                <rect x="0" y="0" width="1" height="1" fill={isDark ? '#e2e8f0' : '#475569'} opacity="0.35" />
                <rect x="3" y="0" width="1" height="1" fill={isDark ? '#e2e8f0' : '#475569'} opacity="0.35" />
                <rect x="1.5" y="0" width="1" height="1" fill={isDark ? '#e2e8f0' : '#475569'} opacity="0.35" />
              </svg>
            </div>
          ))}

          {/* Floating Hearts on Clicks / Excited */}
          {hearts.map((h) => (
            <div
              key={h.id}
              className="absolute pointer-events-none font-mono text-xs select-none"
              style={{
                left: h.x,
                top: h.y,
                animation: 'float-up 1.2s forwards ease-out',
                color: '#f43f5e',
                textShadow: '0 0 6px rgba(244, 63, 94, 0.5)',
              }}
            >
              ❤️
            </div>
          ))}

          {/* Floating 'Z's when Sleeping */}
          {sleepingZs.map((z) => (
            <div
              key={z.id}
              className="absolute pointer-events-none font-mono font-bold text-xs select-none text-indigo-400"
              style={{
                left: z.x,
                top: z.y,
                animation: 'float-up 2s forwards ease-out',
                textShadow: '0 0 4px rgba(99, 102, 241, 0.4)',
              }}
            >
              Z
            </div>
          ))}

          {/* Puppy Container (Position updated via RAF in useCursorFollower) */}
          <div
            ref={containerRef}
            className="absolute top-0 left-0 pointer-events-none will-change-transform"
            style={{
              transform: 'translate3d(-100px, -100px, 0)',
            }}
          >
            <PuppySprite state={puppyState} scale={2.8} />
          </div>
        </div>
      )}

      {/* Floating animation keyframes */}
      <style>{`
        @keyframes float-up {
          0% {
            opacity: 0.9;
            transform: translateY(0px) scale(0.85);
          }
          50% {
            opacity: 1;
            transform: translateY(-16px) scale(1.1);
          }
          100% {
            opacity: 0;
            transform: translateY(-34px) scale(0.9);
          }
        }

        @keyframes fade-out {
          0% {
            opacity: 0.45;
          }
          70% {
            opacity: 0.3;
          }
          100% {
            opacity: 0;
            transform: scale(0.85);
          }
        }
      `}</style>
    </>
  );
}
