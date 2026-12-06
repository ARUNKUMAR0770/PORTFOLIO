import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let start = 0;
    const end = 100;
    const duration = 1200; // ms
    const range = end - start;
    let current = start;
    const increment = 1;
    const stepTime = Math.abs(Math.floor(duration / range));
    
    const timer = setInterval(() => {
      current += increment;
      setCount(current);
      if (current >= end) {
        clearInterval(timer);
        setTimeout(() => {
          setIsDone(true);
        }, 300);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isDone && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ 
            y: "-100vh",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 bg-[#030303] z-[9999] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Accent Glow */}
          <div className="absolute w-[400px] h-[400px] bg-yellow/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="z-10 flex flex-col items-center gap-4 text-center">
            {/* Minimal Brand indicator */}
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.4em] text-yellow font-extrabold font-outfit"
            >
              Arun Kumar
            </motion.span>
            
            {/* Counter */}
            <motion.h1 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-7xl md:text-9xl font-black text-white tracking-tight tabular-nums select-none"
            >
              {count}%
            </motion.h1>
            
            {/* Progress bar line */}
            <div className="w-[160px] h-[1px] bg-white/10 rounded-full mt-2 overflow-hidden relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-yellow rounded-full"
                animate={{ width: `${count}%` }}
                transition={{ duration: 0.05, ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
