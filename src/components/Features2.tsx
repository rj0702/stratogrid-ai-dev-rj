"use client";

import { LocateFixed, FileCheck2, CopyCheck, Sparkles, Zap } from "lucide-react";
// import { Highlighter } from "./ui/highlighter";

const features = [
  {
    title: "Alignment Mapping",
    description: "Shows where divisions are in sync, and where they’re drifting.",
    icon: LocateFixed,
  },
  {
    title: "Compliance at Capture",
    description: "No retroactive fixes needed — compliance is built-in at the source.",
    icon: FileCheck2,
  },
  {
    title: "Self-retraining",
    description: "Adapts to your evolving data without costly manual interventions.",
    icon: Zap,
  },
  {
    title: "Agentic AI Readiness",
    description: "Unique scoring system that recommends the right automation strategies.",
    icon: Sparkles,
  },
  {
    title: "Duplication Detection",
    description: "Surfaces strategic overlaps across silos, prompting unified remediation.",
    icon: CopyCheck,
  },
];

export default function Features2() {
  return (
    <section className="relative py-20 md:py-32 bg-black text-white">
      <div className="mx-auto max-w-6xl px-6">
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            What Makes Us{" "}
            {/* <Highlighter action="underline" iterations={4} color="#22c55e">
              Different
            </Highlighter> */}
            <span className="text-emerald-400">Different</span>
          </h2>
          <p className="text-neutral-400 text-lg">
            We go beyond traditional AI tools. Our platform combines{" "}
            <span className="text-white">deep enterprise context</span> with{" "}
            <span className="text-white">adaptive intelligence</span> to deliver
            measurable results that compound over time.
          </p>
        </div>

        {/* Proof row */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center my-20">
          <div>
            <p className="text-5xl font-bold text-emerald-400">98%</p>
            <p className="text-neutral-400 text-sm">Client retention</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-emerald-400">10x</p>
            <p className="text-neutral-400 text-sm">Faster compliance checks</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-emerald-400">100+</p>
            <p className="text-neutral-400 text-sm">Enterprise integrations</p>
          </div>
        </div> */}

        {/* Cards */}
        <div className="flex flex-row justify-center items-center flex-wrap max-w-6xl gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative max-w-84 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-emerald-500/40 p-8 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-row items-center gap-4">
                {/* Icon container */}
              <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-neutral-900 border border-neutral-800 group-hover:border-emerald-500/50 transition">
                <f.icon className="h-8 w-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold mb-8">{f.title}</h3>
              </div>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
