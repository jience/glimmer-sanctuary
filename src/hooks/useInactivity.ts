import { useState, useEffect, useCallback } from 'react';

export function useInactivity(timeoutMs = 5000) {
  const [isVisible, setIsVisible] = useState(true);

  const resetTimer = useCallback(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [isVisible, timeoutMs]);

  useEffect(() => {
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('touchstart', resetTimer);
    window.addEventListener('keydown', resetTimer);

    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('touchstart', resetTimer);
      window.removeEventListener('keydown', resetTimer);
    };
  }, [resetTimer]);

  return isVisible;
}
