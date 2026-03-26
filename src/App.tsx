import { useState } from 'react';
import { VisualLayer } from './components/VisualLayer';
import { AudioLayer } from './components/AudioLayer';
import { OverlayUI } from './components/OverlayUI';
import { useStreamEngine } from './hooks/useStreamEngine';
import { useInactivity } from './hooks/useInactivity';

function App() {
  const { currentMoment, isPaused, togglePause } = useStreamEngine();
  const isUIVisible = useInactivity(5000);

  const handleOpenStory = () => {
    console.log('Open Story');
  };

  const handleShare = () => {
    console.log('Share Glimmer');
  };

  return (
    <main 
      className={`relative h-full w-full bg-black overflow-hidden transition-all duration-700 ${
        isUIVisible ? 'cursor-default' : 'cursor-none'
      }`}
      onClick={togglePause}
    >
      <VisualLayer moment={currentMoment} />
      <AudioLayer moment={currentMoment} isPaused={isPaused} />
      
      <OverlayUI 
        moment={currentMoment}
        isVisible={isUIVisible}
        isPaused={isPaused}
        onOpenStory={handleOpenStory}
        onShare={handleShare}
        onTogglePause={togglePause}
      />
    </main>
  );
}

export default App;
