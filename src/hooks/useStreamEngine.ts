import { useState, useEffect, useCallback } from 'react';
import { moments } from '../data/moments';

export function useStreamEngine(autoAdvanceMs = 15000) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % moments.length);
  }, []);

  // Pre-fetching the next image
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % moments.length;
    const nextMoment = moments[nextIndex];
    if (nextMoment) {
      const img = new Image();
      img.src = nextMoment.imageUrl;
    }
  }, [currentIndex]);

  // Auto-advance timer
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      next();
    }, autoAdvanceMs);

    return () => clearInterval(timer);
  }, [isPaused, next, autoAdvanceMs]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  return {
    currentMoment: moments[currentIndex],
    currentIndex,
    isPaused,
    next,
    togglePause,
    setIsPaused
  };
}
