import React, { useState, useEffect } from 'react';
import { PUPPY_ANIMATIONS, PALETTE } from './puppyAnimations';

export default function PuppySprite({
  state = 'idle',
  scale = 3, // Each pixel is 3x3px (total 48x48px)
  className = '',
}) {
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  const animation = PUPPY_ANIMATIONS[state] || PUPPY_ANIMATIONS.idle;
  const frames = animation.frames;

  // Frame ticker based on animation speed
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFrameIndex((prev) => (prev + 1) % frames.length);
    }, animation.speed);

    return () => clearInterval(interval);
  }, [state, animation.speed, frames.length]);

  const frame = frames[currentFrameIndex % frames.length] || frames[0];
  const size = 16 * scale;

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: size, height: size }}>
      {/* Pixel Art SVG */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        style={{ imageRendering: 'pixelated' }}
        className="overflow-visible"
      >
        {frame.map((row, y) =>
          row.split('').map((char, x) => {
            const color = PALETTE[char];
            if (!color || color === 'transparent') return null;
            return (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={1}
                height={1}
                fill={color}
              />
            );
          })
        )}
      </svg>

      {/* Subtle Ground Contact Shadow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full pointer-events-none -z-10"
        style={{
          width: scale * 10,
          height: scale * 2.5,
          backgroundColor: 'rgba(0, 0, 0, 0.12)',
          filter: 'blur(1px)',
        }}
      />
    </div>
  );
}
