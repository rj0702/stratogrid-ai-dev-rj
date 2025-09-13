"use client";
import React from "react";
// import Image from "next/image";
import BookDemoButton from "./BookDemoButton";
import { motion } from "framer-motion";
import { TextAnimate } from "./ui/text-animate";
// import BoxOne from "./Box1";
// import BoxTwo from "./Box2";
import NeuralHygine from "./NeuralHygine";
// import NexusOrbSup from "./NexusOrb";
// import DynamicNeuralMap from "./DynamicNeuralMap";
import Box4 from "./Box4";
import Brain from "./Brain";
import { Highlighter } from "./ui/highlighter";

function Hero3() {
  return (
    <div className="w-full h-full bg-black overflow-hidden py-16">
      {/* Background gradient image */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.8 }}
        transition={{ duration: 2, ease: "easeOut", delay: 2 }}
        viewport={{ once: true, amount: 0.4 }}
        className="absolute inset-0 -left-[20%] top-[45%] hidden sm:block z-0"
      >
        <Image
          src="/hero.png"
          alt="Hero visualization"
          fill
          className="object-cover"
          priority
        />
        <div className="z-0 absolute inset-0 bg-gradient-to-t from-black/20 to-black/80" />
      </motion.div> */}

      {/* Content wrapper */}
      <div className="flex flex-col justify-center items-center mx-auto max-w-7xl gap-12 px-8">
        {/* Hero text */}
        <div id="heroText" className="max-w-4xl mx-auto text-center z-10">
            <div className="flex flex-wrap justify-center gap-2">
                {/* <TextAnimate
                    animation="slideUp"
                    by="character"
                    as="h2"
                    className="text-3xl md:text-5xl font-bold mb-4 text-white"
                >
                    Enterprise
                </TextAnimate>

                <TextAnimate
                    animation="slideUp"
                    by="character"
                    as="h2"
                    className="text-3xl md:text-5xl font-bold mb-4 text-emerald-500"
                >
                    Neural Map
                </TextAnimate>

                <TextAnimate
                    animation="slideUp"
                    by="character"
                    as="h2"
                    className="text-3xl md:text-5xl font-bold mb-4 text-white"
                >
                    — The Executive
                </TextAnimate>
                <TextAnimate
                    animation="slideUp"
                    by="character"
                    as="h2"
                    className="text-3xl md:text-5xl font-bold mb-4 text-white"
                >
                    Copilot
                </TextAnimate> */}
                <motion.h1
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                    duration: 0.8,
                    ease: "easeOut"
                    }}
                    className="text-3xl md:text-4xl font-bold mb-4 text-white leading-16"
                >
                    {/* Enterprise <span className="text-emerald-500">Neural Map</span> — The Executive Copilot */}
                    Enterprise Neural Map — <Highlighter action="highlight" color="#009966">The Executive Copilot</Highlighter>
                </motion.h1>
            </div>

          <TextAnimate
            animation="fadeIn"
            by="line"
            as="p"
            delay={0.3}
            className="text-neutral-400 max-w-2xl mx-auto mb-6"
          >
            From file ingestion to AI-powered insights, watch your enterprise
            intelligence take shape. Every step is designed to be intuitive,
            transparent, and fast.
          </TextAnimate>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <BookDemoButton />
          </motion.div>
        </div>

        {/* Steps grid (now 4 cols) */}
        <div
          id="stepsInteraction"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl z-10"
        >
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col justify-end items-center w-full h-72 rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800"
          >
            <div className="relative flex-1 flex items-center justify-center w-full">
              {/* <BoxOne/> */}
              {/* <NexusOrbSup/> */}
            </div>
            <div className="z-50 py-3 w-full bg-neutral-800">
              <p className="mx-2 text-white text-center text-xs">1. Plug in your data sources</p>
            </div>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.8 }}
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col justify-end items-center w-full h-72 rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800"
          >
            <div className="relative flex-1 flex items-center justify-center w-full">
              {/* <BoxTwo/> */}
              <NeuralHygine/>
            </div>
            <div className="z-50 py-3 w-full bg-neutral-800">
              <p className="mx-2 text-white text-center text-xs">2. Neural Hygiene System</p>
            </div>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 1.1 }}
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col justify-end items-center w-full h-72 rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800"
          >
            <div className="relative flex-1 flex items-center justify-center">
              {/* <DynamicNeuralMap/> */}
              <Brain/>
            </div>
            <div className="z-50 py-3 w-full bg-neutral-800">
              <p className="mx-1 text-white text-center text-xs">3. Stratogrid&apos;s Proprietary Neural Pipeline.</p>
            </div>
          </motion.div>

          {/* Step 4 (new) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 1.3 }}
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col justify-end items-center w-full h-72 rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800"
          >
            <div className="relative flex-1 flex items-center justify-center w-full">
              <Box4/>
            </div>
            <div className="z-50 py-3 w-full bg-neutral-800">
              <p className="mx-2 text-white text-center text-xs">4. Get Amazing Results</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Hero3;
