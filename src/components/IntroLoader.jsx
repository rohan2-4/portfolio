import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroLoader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1150);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.9 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04060b] px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.25em] text-cyan-400/90 uppercase">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Initializing Portfolio Runtime</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              ROHAN<span className="text-cyan-400">.</span>DEV
            </h1>
            <div className="h-[2px] w-52 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400"
              />
            </div>
            <p className="font-mono text-[11px] text-slate-400">
              Python · FastAPI · React · MSc Industrial Mathematics
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
