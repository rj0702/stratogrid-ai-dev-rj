"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpiralAnimation } from "@/components/ui/spiral-animation";

export default function IntroLoader({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [show, setShow] = useState(false);
  const [showText, setShowText] = useState(false);
  const [textBgVisible, setTextBgVisible] = useState(false);

  useEffect(() => {
    // ✅ Only show intro on first tab load (not refresh)
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro");
    if (hasSeenIntro) {
      // instantly skip to hero
      onComplete();
      return;
    }
    sessionStorage.setItem("hasSeenIntro", "true");
    setShow(true);

    // Black fade-in behind text appears slightly before text
    const bgTimer = setTimeout(() => {
      setTextBgVisible(true);
    }, 6000);

    // Text appears after spiral almost finishes (~6.3s)
    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 6300);

    // Fade out loader completely at ~8s total
    const hideTimer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 1000);
    }, 8000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(hideTimer);
      clearTimeout(bgTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black overflow-hidden"
        >
          {/* Spiral Animation - responsive centering */}
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <div
                className="
                relative 
                w-[90vw] 
                max-w-[600px] sm:max-w-[800px] md:max-w-[1000px] lg:max-w-[1200px]
                h-[90vh] 
                flex items-center justify-center
                "
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <SpiralAnimation
                    width={1000}
                    height={1000}
                    className="[animation-iteration-count:1] w-full h-full object-contain"
                />
                </div>
            </div>
        </div>

          {/* Black background fade-in behind text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: textBgVisible ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 bg-black z-10 h-full w-full"
          />

          {/* Text fade-in near end */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: showText ? 1 : 0,
              y: showText ? 0 : 10,
            }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-white text-2xl sm:text-3xl md:text-5xl font-bold text-center z-20 px-4"
          >
            Welcome to{" "}
            <span className="text-emerald-400">Stratogrid.ai</span>
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
