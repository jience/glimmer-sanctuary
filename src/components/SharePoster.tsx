import { useRef } from 'react';
import html2canvas from 'html2canvas';
import { Moment } from '../types';

interface SharePosterProps {
  moment: Moment;
  onProcessed: (blob: Blob) => void;
  onCancel: () => void;
}

export function SharePoster({ moment, onProcessed }: SharePosterProps) {
  const posterRef = useRef<HTMLDivElement>(null);

  const capturePoster = async () => {
    if (!posterRef.current) return;
    
    // Create canvas
    const canvas = await html2canvas(posterRef.current, {
      useCORS: true,
      scale: 2, // High resolution
      backgroundColor: '#000',
    });

    canvas.toBlob((blob) => {
      if (blob) onProcessed(blob);
    }, 'image/png');
  };

  // Auto-capture when component mounts (or via ref from parent)
  // For now, we provide the UI to trigger it
  
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden opacity-0">
      <div 
        ref={posterRef}
        className="w-[1080px] h-[1920px] bg-black relative flex flex-col justify-end p-20"
      >
        <img 
          src={moment.imageUrl} 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          alt=""
        />
        
        <div className="relative z-10 space-y-12">
           <div className="space-y-4">
              <h1 className="text-8xl font-light tracking-widest text-white uppercase">
                {moment.title}
              </h1>
              <p className="text-2xl text-white/60 tracking-[0.4em] uppercase">
                {moment.location}
              </p>
           </div>
           
           <p className="text-4xl leading-relaxed text-white/90 italic serif border-l-4 border-white/20 pl-12 py-4">
              "{moment.story}"
           </p>
           
           <div className="pt-12 flex justify-between items-end border-t border-white/10">
              <div>
                 <p className="text-xl tracking-widest text-white/40 uppercase">A Glimmer By</p>
                 <p className="text-2xl text-white/80">{moment.author}</p>
              </div>
              <div className="text-right">
                 <p className="text-xl tracking-[0.5em] text-white/20 uppercase font-bold">Glimmer</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

// Helper to handle the download/share
export const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
