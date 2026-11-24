import React, { useState, useEffect, useCallback } from 'react';
import SpiderSwingOverlay from './SpiderSwingOverlay';
import SwingTrigger from './SwingTrigger';

export default function SpiderSwingManager() {
  const [isTriggered, setIsTriggered] = useState(false);
  const [isSwinging, setIsSwinging] = useState(false);

  // Trigger swing animation safely
  const triggerSwing = useCallback(() => {
    if (isSwinging) return;
    setIsSwinging(true);
    setIsTriggered(true);
  }, [isSwinging]);

  // Handle completion from Three.js scene
  const handleSwingComplete = useCallback(() => {
    setIsTriggered(false);
    setIsSwinging(false);
  }, []);

  // Automatic entrance trigger:
  // Plays once after 2.5s on first visit to hero section
  useEffect(() => {
    const hasAutoPlayed = sessionStorage.getItem('spider_initial_swing_played');
    if (!hasAutoPlayed) {
      const timer = setTimeout(() => {
        triggerSwing();
        sessionStorage.setItem('spider_initial_swing_played', 'true');
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [triggerSwing]);

  return (
    <>
      {/* 3D Web Swinging Canvas Overlay (pointer-events: none) */}
      <SpiderSwingOverlay
        isTriggered={isTriggered}
        onSwingComplete={handleSwingComplete}
      />

      {/* Floating Interactive Trigger Button */}
      <SwingTrigger
        onTrigger={triggerSwing}
        isSwinging={isSwinging}
      />
    </>
  );
}
