import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Progress interval
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsVisible(false);
        // Wait for fade exit animation before reporting complete
        setTimeout(onComplete, 600);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
        >
          <div className="flex flex-col items-center max-w-xs px-4">
            {/* Animated Logo Container */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.05, 1], opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative flex items-center justify-center w-24 h-24 mb-6 rounded-3xl bg-radial from-slate-50 to-emerald-50 shadow-xs"
            >
              {/* Outer Pulsing Ring */}
              <div className="absolute inset-0 border-2 rounded-3xl border-primary/20 animate-ping opacity-75"></div>
              
              {/* Inner Circle / Icon */}
              <div className="relative text-primary text-4xl">
                <i className="fa-solid fa-brain-circuit animate-pulse-slow"></i>
              </div>
            </motion.div>

            {/* Title / Typography */}
            <motion.h1
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-2xl font-serif font-semibold tracking-tight text-primary text-center"
            >
              Dhaka Mental Hospital
            </motion.h1>
            
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 0.7 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-xs font-accent tracking-widest uppercase text-secondary font-bold mt-1 text-center"
            >
              Healing Minds • Restoring Hope
            </motion.p>

            {/* Custom Progress Bar Section */}
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-8 overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-secondary"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut" }}
              ></motion.div>
            </div>

            <span className="text-[10px] font-mono tracking-wider text-slate-400 mt-2">
              Loading healthcare portal... {Math.min(progress, 100)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
