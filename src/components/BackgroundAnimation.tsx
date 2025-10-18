import React from 'react';
import { motion } from 'framer-motion';
import { JusticeScaleIcon } from './ui/JusticeScaleIcon';

const icons = Array.from({ length: 15 });

export const BackgroundAnimation: React.FC = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-gray-50">
      {icons.map((_, i) => {
        const size = Math.random() * 80 + 20; // 20px to 100px
        const duration = Math.random() * 20 + 15; // 15s to 35s
        const delay = Math.random() * 10;
        const startY = Math.random() * 100;
        const startX = Math.random() * 100;
        const endX = Math.random() * 100;
        
        return (
          <motion.div
            key={i}
            initial={{ 
              top: `${startY}%`, 
              left: `${startX}%`,
              opacity: 0,
              y: '-50%',
              x: '-50%',
            }}
            animate={{
              top: [`${startY}%`, `${100 - startY}%`],
              left: [`${startX}%`, `${endX}%`],
              opacity: [0, 0.05, 0.05, 0],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              width: size,
              height: size,
            }}
          >
            <JusticeScaleIcon className="w-full h-full text-gray-300" />
          </motion.div>
        );
      })}
    </div>
  );
};
