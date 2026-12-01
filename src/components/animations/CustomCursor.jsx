import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Interactive Custom Cursor Tracker
 * - Smooth spring-damped outer reticle + responsive inner dot
 * - Morphs on interactive elements (links, buttons, [data-cursor])
 * - Automatically disabled on touch devices and prefers-reduced-motion
 */
export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 26, stiffness: 360, mass: 0.35 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!enabled || shouldReduceMotion) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);

      const target = e.target;
      if (!target || !(target instanceof Element)) return;

      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor]');
      if (interactiveEl) {
        setIsHovering(true);
        const label = interactiveEl.getAttribute('data-cursor-label') || '';
        setCursorLabel(label);
      } else {
        setIsHovering(false);
        setCursorLabel('');
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled, shouldReduceMotion, mouseX, mouseY]);

  if (!enabled || shouldReduceMotion || !isVisible) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[95] overflow-hidden">
      {/* Outer Spring-Damped Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 42 : 28,
          height: isHovering ? 42 : 28,
          scale: isPressed ? 0.85 : 1,
          borderColor: isHovering ? 'rgba(79, 70, 229, 0.75)' : 'rgba(79, 70, 229, 0.38)',
          backgroundColor: isHovering ? 'rgba(79, 70, 229, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border-[1.5px] flex items-center justify-center backdrop-blur-[1px]"
      >
        {cursorLabel && (
          <span className="text-[9px] font-mono font-semibold text-indigo-700 uppercase tracking-wider">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* Inner Precision Core Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isPressed ? 1.4 : isHovering ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.5)]"
      />
    </div>
  );
}
