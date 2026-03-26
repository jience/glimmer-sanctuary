import { useState } from 'react';
import { VisualLayer } from './components/VisualLayer';
import { AudioLayer } from './components/AudioLayer';
import { OverlayUI } from './components/OverlayUI';
import { StoryPanel } from './components/StoryPanel';
import { useStreamEngine } from './hooks/useStreamEngine';
import { useInactivity } from './hooks/useInactivity';

function App() {
  const { currentMoment, isPaused, togglePause, setIsPaused } = useStreamEngine();
  const isUIVisible = useInactivity(5000);
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  const handleOpenStory = () => {
    setIsStoryOpen(true);
    setIsPaused(true);
  };

  const handleCloseStory = () => {
    setIsStoryOpen(false);
    setIsPaused(false);
  };

  const handleShare = () => {
    console.log('Share Glimmer');
  };

  return (
    <main 
      className={`relative h-full w-full bg-black overflow-hidden transition-all duration-700 ${
        isUIVisible || isStoryOpen ? 'cursor-default' : 'cursor-none'
      }`}
      onClick={!isStoryOpen ? togglePause : undefined}
    >
      <VisualLayer moment={currentMoment} />
      <AudioLayer moment={currentMoment} isPaused={isPaused} />
      
      <OverlayUI 
        moment={currentMoment}
        isVisible={isUIVisible && !isStoryOpen}
        isPaused={isPaused}
        onOpenStory={handleOpenStory}
        onShare={handleShare}
        onTogglePause={togglePause}
      />

      <StoryPanel 
        moment={currentMoment}
        isOpen={isStoryOpen}
        onClose={handleCloseStory}
      />
    </main>
  );
}

export default App;
