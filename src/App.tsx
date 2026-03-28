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
          allowTaint: true,
          scale: 2,
          backgroundColor: '#000000',
          logging: false,
          onclone: (clonedDoc) => {
            // Remove modern CSS that html2canvas cannot parse (oklch, oklab)
            // But we keep the inline styles we've carefully added
            const styles = clonedDoc.querySelectorAll('style');
            styles.forEach(style => {
              if (style.textContent?.includes('oklch') || style.textContent?.includes('oklab')) {
                style.remove();
              }
            });

            // Ensure the cloned poster is technically "visible" for the capture engine
            const clonedPoster = clonedDoc.querySelector('.glimmer-poster-container') as HTMLElement;
            if (clonedPoster) {
              clonedPoster.style.opacity = '1';
              clonedPoster.style.visibility = 'visible';
              clonedPoster.style.left = '0';
              clonedPoster.style.top = '0';
            }
          }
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
    }, 200); // Increased timeout to 200ms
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

      {/* Hidden Poster Template - Off-screen instead of opacity: 0 */}
      <div 
        className="glimmer-poster-container" 
        style={{ 
          position: 'fixed', 
          top: '-9999px', 
          left: '-9999px', 
          zIndex: -1, 
          pointerEvents: 'none', 
          overflow: 'hidden',
          width: '1080px',
          height: '1920px'
        }}
      >
         <div 
           style={{ 
             width: '1080px', 
             height: '1920px', 
             backgroundColor: '#000000',
             position: 'relative',
             display: 'flex',
             flexDirection: 'column',
             justifyContent: 'flex-end',
             padding: '80px'
           }}
         >
            <img 
              src={currentMoment.imageUrl} 
              crossOrigin="anonymous"
              style={{ 
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.8 
              }}
              alt=""
            />
            <div style={{ position: 'relative', zIndex: 10 }}>
               <div style={{ marginBottom: '60px' }}>
                  <h1 style={{ fontSize: '96px', fontWeight: 300, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ffffff', margin: 0, marginBottom: '20px', lineHeight: 1 }}>{currentMoment.title}</h1>
                  <p style={{ fontSize: '24px', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)', margin: 0 }}>{currentMoment.location}</p>
               </div>
               
               <div style={{ marginBottom: '80px' }}>
                 <p style={{ fontSize: '40px', lineHeight: 1.5, fontStyle: 'italic', color: 'rgba(255, 255, 255, 0.9)', borderLeft: '4px solid rgba(255, 255, 255, 0.2)', paddingLeft: '48px', paddingTop: '16px', paddingBottom: '16px', margin: 0 }}>
                    "{currentMoment.story}"
                 </p>
               </div>

               <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div>
                     <p style={{ fontSize: '20px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.4)', margin: 0, marginBottom: '8px' }}>A Glimmer By</p>
                     <p style={{ fontSize: '24px', color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>{currentMoment.author}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                     <p style={{ fontSize: '20px', letterSpacing: '0.5em', textTransform: 'uppercase', fontWeight: 'bold', color: 'rgba(255, 255, 255, 0.2)', margin: 0 }}>Glimmer</p>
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
