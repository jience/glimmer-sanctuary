import { motion, AnimatePresence } from 'framer-motion';
import type { Moment } from '../types';

interface VisualLayerProps {
  moment: Moment;
}

export function VisualLayer({ moment }: VisualLayerProps) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={moment.id}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 4, ease: 'easeInOut' },
            scale: { duration: 15, ease: 'linear' }
          }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${moment.imageUrl})` }}
        >
          {/* Subtle overlay to ensure text readability later */}
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
