import { useState, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { VisualLayer } from './components/VisualLayer';
import { AudioLayer } from './components/AudioLayer';
import { OverlayUI } from './components/OverlayUI';
import { StoryPanel } from './components/StoryPanel';
import { downloadBlob } from './components/SharePoster';
import { useStreamEngine } from './hooks/useStreamEngine';
import { useInactivity } from './hooks/useInactivity';

function App() {
  const { currentMoment, isPaused, togglePause, setIsPaused } = useStreamEngine();
  const isUIVisible = useInactivity(5000);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const handleOpenStory = () => {
    setIsStoryOpen(true);
    setIsPaused(true);
  };

  const handleCloseStory = () => {
    setIsStoryOpen(false);
    setIsPaused(false);
  };

  const handleShare = async () => {
    if (isSharing) return;
    setIsSharing(true);
    
    // Tiny delay to ensure component is rendered
    setTimeout(async () => {
      try {
        const posterElement = document.querySelector('.glimmer-poster-container') as HTMLElement;
        if (!posterElement) {
          throw new Error('Poster element not found');
        }

        const canvas = await html2canvas(posterElement, {
          useCORS: true,
          scale: 2,
          backgroundColor: '#000',
          logging: false,
        });
        
        canvas.toBlob((blob) => {
          if (blob) {
            downloadBlob(blob, `glimmer-${currentMoment.id}.png`);
          }
          setIsSharing(false);
        }, 'image/png');
      } catch (error) {
        console.error('Failed to create poster:', error);
        setIsSharing(false);
      }
    }, 100);
  };

  return (
    <main 
      className={`relative h-full w-full bg-black overflow-hidden transition-all duration-700 ${
        (isUIVisible || isStoryOpen) && !isSharing ? 'cursor-default' : 'cursor-none'
      }`}
      onClick={!isStoryOpen ? togglePause : undefined}
    >
      <VisualLayer moment={currentMoment} />
      <AudioLayer moment={currentMoment} isPaused={isPaused} />
      
      <OverlayUI 
        moment={currentMoment}
        isVisible={isUIVisible && !isStoryOpen && !isSharing}
        isPaused={isPaused}
        isFullscreen={isFullscreen}
        onOpenStory={handleOpenStory}
        onShare={handleShare}
        onTogglePause={togglePause}
        onToggleFullscreen={toggleFullscreen}
      />

      <StoryPanel 
        moment={currentMoment}
        isOpen={isStoryOpen}
        onClose={handleCloseStory}
      />

      {/* Hidden Poster Template */}
      <div className="glimmer-poster-container fixed inset-0 z-[-1] pointer-events-none overflow-hidden opacity-0">
         <div className="w-[1080px] h-[1920px] bg-black relative flex flex-col justify-end p-20" style={{ backgroundColor: '#000000' }}>
            <img 
              src={currentMoment.imageUrl} 
              crossOrigin="anonymous"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ opacity: 0.8 }}
              alt=""
            />
            <div className="relative z-10 space-y-12">
               <div className="space-y-4">
                  <h1 className="text-8xl font-light tracking-widest uppercase" style={{ color: '#ffffff' }}>{currentMoment.title}</h1>
                  <p className="text-2xl tracking-[0.4em] uppercase" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>{currentMoment.location}</p>
               </div>
               <p className="text-4xl leading-relaxed italic border-l-4 pl-12 py-4" style={{ color: 'rgba(255, 255, 255, 0.9)', borderColor: 'rgba(255, 255, 255, 0.2)' }}>"{currentMoment.story}"</p>
               <div className="pt-12 flex justify-between items-end border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                  <div>
                     <p className="text-xl tracking-widest uppercase" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>A Glimmer By</p>
                     <p className="text-2xl" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>{currentMoment.author}</p>
                  </div>
                  <div className="text-right">
                     <p className="text-xl tracking-[0.5em] uppercase font-bold" style={{ color: 'rgba(255, 255, 255, 0.2)' }}>Glimmer</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Loading Overlay for Sharing */}
      {isSharing && (
        <div className="absolute inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center">
           <div className="text-center space-y-4">
              <div className="w-12 h-12 border-2 border-white/20 border-t-white/80 rounded-full animate-spin mx-auto" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">Creating your Glimmer...</p>
           </div>
        </div>
      )}
    </main>
  );
}

export default App;
