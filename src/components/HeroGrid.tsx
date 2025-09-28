"use client";
import React from "react";
import BookDemoButton from "./BookDemoButton";
import { motion } from "framer-motion";
import { Highlighter } from "./ui/highlighter";
// import { TextAnimate } from "./ui/text-animate";
// import { MorphingText } from "@/components/ui/morphing-text";
import { ShineBorder } from "@/components/ui/shine-border";
import Image from "next/image";
 
// const texts = [
//   "Supply Chain Disruption",
//   "Credit Risks",
//   "Cybersecurity Threats",
// ];

// const images = [
//   { src: "/grid1.png", alt: "Grid 1" },
//   { src: "/grid2.png", alt: "Grid 2" },
//   { src: "/grid3.png", alt: "Grid 3" },
//   { src: "/grid4.png", alt: "Grid 4" },
// ];

// New test comment

function HeroGrid() {
  return (
    <div className="flex flex-col items-center pb-16">
      <div className="font-sans max-w-7xl mx-auto w-full min-h-full grid grid-cols-1 md:grid-cols-[35%_65%] bg-black text-white sm:py-12 px-2 sm:px-0">
      {/* Left Text Column */}
      <div className="relative flex flex-col justify-start items-start max-w-3xl mx-auto px-6 py-8 sm:py-20 sm:pl-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative text-3xl md:text-4xl font-bold leading-tight capitalize"
        >
          We turn your entire organization into a 
          <Highlighter action="underline" color="#009966" textcolor="#00BC7D">
            Neural Map.
          </Highlighter>{" "}
          </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-neutral-400 max-w-md my-6"
        >
          The first-ever organizational brain scan — revealing every pattern, every department, every risk, every connection. Imagine Google Maps for your organization.
        </motion.p>

        <BookDemoButton />
      </div>

        {/* Foreground glowing bento boxes */}
        <div className="w-[90%] mx-auto relative">
          <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 h-fit  p-0 sm:py-8 md:py-12 ">

            {/* Vignette overlay */}
            <div id="vignette" className="absolute inset-0 pointer-events-none z-10 bg-radial from-black/0 from-30% to-black to-80%"></div>

            <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0 }}
            className="hidden sm:block bg-transparent w-full h-auto rounded-xl aspect-square border-1 border-neutral-700 overflow-hidden"
          >
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-20 bg-transparent w-full h-auto rounded-xl aspect-square"
          > 
            <Image
              src="/grid1.webp"
              alt="Grid 1"
              className="z-20 w-full h-auto rounded-xl translate-y-12 shadow-lg aspect-square border-1 border-neutral-800"
              width={400}
              height={400}
              
            //   style={{
            //   boxShadow: "0 0 20px rgba(0, 188, 125, 0.6)",
            // }}
            />
            <ShineBorder shineColor={["#00CF8E"]} className="translate-y-12"/>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-20 bg-transparent w-full h-auto rounded-xl aspect-square"
          >
            <Image
              src="/grid2.webp"
              alt="Grid 1"
              className="z-20 w-full h-auto rounded-xl -translate-y-12 shadow-lg aspect-square border-1 border-neutral-800"
              width={400}
              height={400}
              
            //   style={{
            //   boxShadow: "0 0 20px rgba(0, 188, 125, 0.6)",
            // }}
            />
            <ShineBorder shineColor={["#00CF8E"]} className="-translate-y-12"/>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0 }}
            className="hidden sm:block bg-transparent w-full h-auto rounded-xl aspect-square border-1 border-neutral-700"
          >
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0 }}
            className="hidden sm:block bg-transparent w-full h-auto rounded-xl aspect-square border-1 border-neutral-700"
          >
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-20 bg-transparent w-full h-auto rounded-xl aspect-square"
          >
            <Image
              src="/grid3.webp"
              alt="Grid 1"
              className="z-20 w-full h-auto rounded-xl translate-y-12 shadow-lg aspect-square border-1 border-neutral-800"
              width={400}
              height={400}
              
            //   style={{
            //   boxShadow: "0 0 20px rgba(0, 188, 125, 0.6)",
            // }}
            />
            <ShineBorder shineColor={["#00CF8E"]} className="translate-y-12"/>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-20 bg-transparent w-full h-auto rounded-xl aspect-square"
          >
            <Image
              src="/grid4.webp"
              alt="Grid 1"
              className="z-20 w-full h-auto rounded-xl -translate-y-12 shadow-lg aspect-square border-1 border-neutral-800"
              width={400}
              height={400}
              
            //   style={{
            //   boxShadow: "0 0 20px rgba(0, 188, 125, 0.6)",
            // }}
            />
            <ShineBorder shineColor={["#00CF8E"]} className="-translate-y-12"/>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0 }}
            className="hidden sm:block bg-transparent w-full h-auto rounded-xl aspect-square border-1 border-neutral-700 overflow-hidden"
          >
          </motion.div>
          </div>
        </div>
      </div>
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
          duration: 0.8,
          ease: "easeOut"
          }}
          className="px-6 text-md text-neutral-400 max-w-6xl pt-20 sm:pt-12 text-center"
        >
          Welcome to the future of business intelligence, where neural maps replace outdated dashboards. See what executives have never seen before: the living nervous system of your business. Every connection mapped. Every risk visualized. Every opportunity revealed through AI-powered neural visualization that transforms organizational chaos into strategic clarity and competitive advantage.
      </motion.h1>
        {/* <div className="pt-24 pb-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
            duration: 0.8,
            ease: "easeOut"
            }}
            className="text-2xl md:text-3xl font-bold text-white leading-16"
            >
            Welcome to the future of Business <span className="text-emerald-500">Intelligence</span>
          </motion.h1>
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
        </div> */}
      </div>
    </div>
  );
}

export default HeroGrid;
