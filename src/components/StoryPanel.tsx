import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, User } from 'lucide-react';
import type { Moment } from '../types';

interface StoryPanelProps {
  moment: Moment;
  isOpen: boolean;
  onClose: () => void;
}

export function StoryPanel({ moment, isOpen, onClose }: StoryPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-black/80 backdrop-blur-xl border-l border-white/10 p-12 z-50 overflow-y-auto"
          >
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X size={24} className="text-white/60" />
            </button>

            <div className="mt-12 space-y-12">
              <div className="space-y-4">
                <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">The Moment</h3>
                <h2 className="text-4xl font-light tracking-wide text-white leading-tight">
                  {moment.title}
                </h2>
              </div>

              <div className="space-y-6">
                 <p className="text-xl font-light leading-relaxed text-white/90 italic serif">
                    "{moment.story}"
                 </p>
              </div>

              <div className="pt-12 border-t border-white/10 space-y-8">
                 <div className="flex items-center gap-4 group">
                    <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                       <MapPin size={20} className="text-white/60" />
                    </div>
                    <div>
                       <p className="text-[10px] uppercase tracking-widest text-white/40">Location</p>
                       <p className="text-white/80">{moment.location}</p>
                    </div>
                 </div>

                 <div className="flex items-center gap-4 group">
                    <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                       <User size={20} className="text-white/60" />
                    </div>
                    <div>
                       <p className="text-[10px] uppercase tracking-widest text-white/40">Captured By</p>
                       <p className="text-white/80">{moment.author}</p>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
