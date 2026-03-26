import { motion, AnimatePresence } from 'framer-motion';
import { Info, Share2, Maximize2, Minimize2, Play, Pause } from 'lucide-react';
import type { Moment } from '../types';

interface OverlayUIProps {
  moment: Moment;
  isVisible: boolean;
  isPaused: boolean;
  onOpenStory: () => void;
  onShare: () => void;
  onTogglePause: () => void;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
}

export function OverlayUI({
  moment,
  isVisible,
  isPaused,
  onOpenStory,
  onShare,
  onTogglePause,
  onToggleFullscreen,
  isFullscreen
}: OverlayUIProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex flex-col justify-between p-8 pointer-events-none"
        >
          {/* Top Row: System Icons */}
          <div className="flex justify-end gap-6 pointer-events-auto">
             <button 
                onClick={(e) => { e.stopPropagation(); onToggleFullscreen(); }}
                className="text-white/60 hover:text-white transition-colors"
             >
               {isFullscreen ? <Minimize2 size={24} /> : <Maximize2 size={24} />}
             </button>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col items-center gap-12">
            
            {/* Moment Info */}
            <motion.div 
               initial={{ y: 20 }}
               animate={{ y: 0 }}
               className="text-center"
            >
              <h2 className="text-3xl font-light tracking-[0.2em] uppercase text-white mb-2">
                {moment.title}
              </h2>
              <p className="text-white/60 font-light tracking-widest text-sm uppercase">
                {moment.author} — {moment.location}
              </p>
            </motion.div>

            {/* Controls */}
            <div className="flex items-center gap-12 pointer-events-auto">
               <button 
                  onClick={(e) => { e.stopPropagation(); onOpenStory(); }}
                  className="group flex flex-col items-center gap-2"
               >
                 <div className="p-4 rounded-full border border-white/20 bg-black/20 backdrop-blur-sm group-hover:bg-white/10 transition-all">
                   <Info size={24} className="text-white/80" />
                 </div>
                 <span className="text-[10px] uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-all">Story</span>
               </button>

               <button 
                  onClick={(e) => { e.stopPropagation(); onTogglePause(); }}
                  className="p-6 rounded-full border border-white/40 bg-white/5 backdrop-blur-md hover:scale-105 transition-all"
               >
                 {isPaused ? <Play size={32} /> : <Pause size={32} />}
               </button>

               <button 
                  onClick={(e) => { e.stopPropagation(); onShare(); }}
                  className="group flex flex-col items-center gap-2"
               >
                 <div className="p-4 rounded-full border border-white/20 bg-black/20 backdrop-blur-sm group-hover:bg-white/10 transition-all">
                   <Share2 size={24} className="text-white/80" />
                 </div>
                 <span className="text-[10px] uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-all">Share</span>
               </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
