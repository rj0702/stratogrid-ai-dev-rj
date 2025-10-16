"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import IntroLoader from "@/components/ui/intro-loader";
import HeroGrid from "@/components/HeroGrid";

export default function MainHero() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      {/* Intro Loader (fades out automatically) */}
      {!loaded && <IntroLoader onComplete={() => setLoaded(true)} />}

      {/* Hero Section (fades in once loader completes) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="w-full"
      >
        <HeroGrid />
      </motion.div>
    </div>
  );
}
