import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function ScoreDisplay({ value, suffix = '', animate = false, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(animate && !shouldReduceMotion ? 0 : value);

  useEffect(() => {
    if (!animate || shouldReduceMotion || value === 0) {
      setDisplayValue(value);
      return;
    }

    let rafId = null;
    const duration = 550;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [value, animate, shouldReduceMotion]);

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {displayValue}
      {suffix}
    </span>
  );
}
