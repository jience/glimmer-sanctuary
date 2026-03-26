import { useEffect, useRef } from 'react';
import { Howl } from 'howler';
import type { Moment } from '../types';

interface AudioLayerProps {
  moment: Moment;
  isPaused: boolean;
}

export function AudioLayer({ moment, isPaused }: AudioLayerProps) {
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    // Fade out previous sound if it exists
    const prevSound = soundRef.current;
    if (prevSound) {
      prevSound.fade(prevSound.volume(), 0, 2000);
      setTimeout(() => prevSound.stop(), 2000);
    }

    // Load and fade in new sound
    const newSound = new Howl({
      src: [moment.audioUrl],
      loop: true,
      volume: 0,
      html5: true, // Needed for external URLs
    });

    newSound.play();
    newSound.fade(0, 0.5, 4000); // Fade in to 50% volume over 4s
    soundRef.current = newSound;

    return () => {
      if (newSound) {
        newSound.fade(newSound.volume(), 0, 1000);
        setTimeout(() => newSound.stop(), 1000);
      }
    };
  }, [moment.id, moment.audioUrl]);

  useEffect(() => {
    if (soundRef.current) {
      if (isPaused) {
        soundRef.current.pause();
      } else {
        soundRef.current.play();
      }
    }
  }, [isPaused]);

  return null; // This is a logic-only component
}
