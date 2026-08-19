import { useEffect } from 'react';
import { motion } from 'framer-motion';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="loader"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.5, ease: [0.83, 0, 0.39, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
    >
      <motion.img
        src="https://synergydr.com/wp-content/uploads/2015/11/SynergyLogo-10.svg"
        alt="Synergy Direct Response"
        initial={{ scale: 0.85, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="h-14 md:h-20 w-auto mb-8"
      />
      <div className="w-40 md:w-56 h-[3px] bg-gray-200 overflow-hidden rounded-full">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className="h-full w-full bg-brand"
        />
      </div>
    </motion.div>
  );
};
