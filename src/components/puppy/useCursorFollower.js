import { useState, useEffect, useRef } from 'react';

/**
 * High-performance cursor follower hook
 * Uses requestAnimationFrame and direct DOM updates to avoid unnecessary React re-renders.
 */
export default function useCursorFollower({ isEnabled = true }) {
  const containerRef = useRef(null);
  const [puppyState, setPuppyState] = useState('idle'); // 'idle' | 'walking' | 'running' | 'sitting' | 'sleeping' | 'excited'
  const [pawPrints, setPawPrints] = useState([]);
  const [hearts, setHearts] = useState([]);
  const [sleepingZs, setSleepingZs] = useState([]);

  // Internal physics & tracking refs
  const mouseRef = useRef({ x: -100, y: -100, lastMoved: 0 });
  const puppyRef = useRef({ x: -100, y: -100 });
  const facingRightRef = useRef(true);
  const lastStateRef = useRef('idle');
  const isExcitedRef = useRef(false);
  const lastPawRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check for touch-only devices or reduced motion
    const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isEnabled || isTouchOnly || prefersReducedMotion) {
      return;
    }

    // Initialize puppy position near center of viewport on mount
    const startX = window.innerWidth * 0.7;
    const startY = window.innerHeight * 0.7;
    mouseRef.current = { x: startX, y: startY, lastMoved: Date.now() };
    puppyRef.current = { x: startX - 35, y: startY + 20 };

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.lastMoved = Date.now();
    };

    const handleClick = () => {
      isExcitedRef.current = true;
      setPuppyState('excited');
      lastStateRef.current = 'excited';

      // Spawn celebratory floating hearts at puppy's current location
      const newHeart = {
        id: Date.now(),
        x: puppyRef.current.x + (Math.random() * 20 - 10),
        y: puppyRef.current.y - 20,
      };
      setHearts((prev) => [...prev.slice(-4), newHeart]);

      // Reset back to idle after 1.2s
      setTimeout(() => {
        isExcitedRef.current = false;
        mouseRef.current.lastMoved = Date.now();
      }, 1200);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick);

    // Sleeping 'Z's spawner interval when sleeping
    const zInterval = setInterval(() => {
      if (lastStateRef.current === 'sleeping') {
        const newZ = {
          id: Date.now(),
          x: puppyRef.current.x + 15 + (Math.random() * 8 - 4),
          y: puppyRef.current.y - 12,
        };
        setSleepingZs((prev) => [...prev.slice(-3), newZ]);
      }
    }, 1100);

    let animationFrameId;

    const tick = () => {
      const now = Date.now();
      const mouse = mouseRef.current;
      const puppy = puppyRef.current;

      // Desired offset behind the cursor
      // Follows slightly to the left/right and below the cursor
      const offsetX = facingRightRef.current ? -34 : 34;
      const offsetY = 24;

      const targetX = mouse.x + offsetX;
      const targetY = mouse.y + offsetY;

      // Delta to target
      const dx = targetX - puppy.x;
      const dy = targetY - puppy.y;
      const dist = Math.hypot(dx, dy);

      // Determine orientation based on horizontal distance
      if (mouse.x > puppy.x + 8) {
        facingRightRef.current = true;
      } else if (mouse.x < puppy.x - 8) {
        facingRightRef.current = false;
      }

      // Smooth lerp physics
      // Puppy catches up smoothly, faster if further away
      const speed = dist > 140 ? 0.095 : 0.065;
      puppy.x += dx * speed;
      puppy.y += dy * speed;

      // State determination (unless currently excited by a click)
      if (!isExcitedRef.current) {
        const timeStill = now - mouse.lastMoved;
        let newState = 'idle';

        if (dist > 150) {
          newState = 'running';
        } else if (dist > 14) {
          newState = 'walking';
        } else {
          // Still / stopped
          if (timeStill > 7000) {
            newState = 'sleeping';
          } else if (timeStill > 2400) {
            newState = 'sitting';
          } else {
            newState = 'idle';
          }
        }

        // Only trigger state change in React if it actually changed
        if (newState !== lastStateRef.current) {
          lastStateRef.current = newState;
          setPuppyState(newState);
        }

        // Drop occasional paw prints when walking or running
        if (newState === 'walking' || newState === 'running') {
          const pawDist = Math.hypot(puppy.x - lastPawRef.current.x, puppy.y - lastPawRef.current.y);
          if (pawDist > 38) {
            lastPawRef.current = { x: puppy.x, y: puppy.y };
            const newPaw = {
              id: now,
              x: puppy.x + (facingRightRef.current ? 12 : 24),
              y: puppy.y + 36,
              facingRight: facingRightRef.current,
            };
            setPawPrints((prev) => [...prev.slice(-6), newPaw]);
          }
        }
      }

      // High-frequency direct DOM translation update (zero React re-renders)
      if (containerRef.current) {
        const flip = facingRightRef.current ? 'scaleX(1)' : 'scaleX(-1)';
        containerRef.current.style.transform = `translate3d(${puppy.x}px, ${puppy.y}px, 0) ${flip}`;
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(zInterval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [isEnabled]);

  // Clean up old paw prints, hearts, and Zs periodically
  useEffect(() => {
    const cleanup = setInterval(() => {
      const now = Date.now();
      setPawPrints((prev) => prev.filter((p) => now - p.id < 2400));
      setHearts((prev) => prev.filter((h) => now - h.id < 1400));
      setSleepingZs((prev) => prev.filter((z) => now - z.id < 2200));
    }, 1000);

    return () => clearInterval(cleanup);
  }, []);

  return {
    containerRef,
    puppyState,
    pawPrints,
    hearts,
    sleepingZs,
  };
}
