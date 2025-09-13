"use client";
import React from "react";
import { motion } from "framer-motion";
import { Database, ShieldCheck, Network, Sparkles } from "lucide-react";
import BookDemoButton from "./BookDemoButton";
import { TextAnimate } from "./ui/text-animate";

const steps = [
  {
    title: "1. Plug in your data sources",
    description: "Seamlessly connect to enterprise systems like Slack, Jira, AWS, and more.",
    icon: Database,
    delay: 0.5,
  },
  {
    title: "2. Neural Hygiene System",
    description: "Cleanses, aligns, and structures your data for maximum reliability.",
    icon: ShieldCheck,
    delay: 0.8,
  },
  {
    title: "3. Stratogrid Neural Network",
    description: "Your enterprise data flows through a robust, adaptive neural framework.",
    icon: Network,
    delay: 1.1,
  },
  {
    title: "4. Unlock insights instantly",
    description: "Get real-time, actionable intelligence powered by AI-driven analysis.",
    icon: Sparkles,
    delay: 1.3,
  },
];

function Hero4() {
  return (
    <div className="w-full h-full bg-black overflow-hidden py-16">
      {/* Content wrapper */}
      <div className="flex flex-col justify-center items-center mx-auto max-w-7xl gap-16 px-8">
        {/* Hero text */}
        <div id="heroText" className="max-w-4xl mx-auto text-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="text-3xl md:text-5xl font-bold mb-4 text-white"
          >
            Enterprise <span className="text-emerald-500">Neural Map</span> — The Executive Copilot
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
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <BookDemoButton />
          </motion.div>
        </div>

        {/* Steps styled like feature cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 w-full max-w-6xl z-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: step.delay }}
              viewport={{ once: true, amount: 0.4 }}
              className="flex flex-col justify-start items-start text-left w-full rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800 hover:border-emerald-500/40 p-4 sm:p-6 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="relative mb-6 flex h-10 sm:h-12 w-10 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl bg-neutral-900 border border-neutral-800 group-hover:border-emerald-500/50 transition">
                <step.icon className="h-8 w-6 sm:h-6 sm:w-8 text-emerald-400" />
              </div>
              {/* Title */}
              <h3 className="text-md sm:text-lg font-bold mb-3 text-white">{step.title}</h3>
              {/* Description */}
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero4;
