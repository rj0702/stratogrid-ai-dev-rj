"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-black text-white pt-20 sm:pt-4 pb-20 px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center mb-12"
      >
        <h3 className="text-neutral-500 text-md tracking-wider">About</h3>
        <h2 className="text-5xl font-bold">Stratogrid</h2>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-10 text-neutral-300">
        {[
          {
            heading: "AI-Augmented Leadership Starts Here",
            content:
              "Stratogrid gives leaders a living pulse of their business—and the insights to lead with confidence. With real-time clarity and GPT-driven intelligence, you’ll never have to fly blind again.",
          },
          {
            heading: "What We Deliver",
            list: [
              "Clarity on performance and priorities – AI reveals what’s working, what’s drifting, and what needs attention.",
              "Early detection of risk – Identify silos, duplicated issues, and cross-functional bottlenecks before they impact results.",
              "Proactive alerts – Spot anomalies and strategic drift before KPIs or OKRs collapse.",
            ],
          },
          {
            heading: "How It Works",
            list: [
              "Visual intelligence without the noise – From UMAP to SOM to Voronoi, we transform your data into AI-labeled clusters—no dashboard deciphering required.",
              "Dynamic semantic mapping – Your enterprise mapped in real time, continuously updated from meetings, messages, and milestones.",
              "Agentic AI readiness scores – Pinpoint where to deploy RPA, copilots, and intelligent assistants for maximum impact.",
            ],
          },
          {
            heading: "Built for the Real World",
            list: [
              "Seamless integration – Connect with your internal systems: email, chat, KPIs, incidents, ticketing, and ERP.",
              "Enterprise-grade security – Fully compliant with SEC, FINRA, and GDPR; secure by design.",
              "Always evolving – Learns and adapts with your organization, ensuring insights stay relevant.",
            ],
            footer:
              "Stratogrid distills thousands of signals into exactly what leaders need to know—right now.",
          },
        ].map((block, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.15 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              {block.heading}
            </h3>

            {block.content && (
              <p className="text-neutral-400">{block.content}</p>
            )}

            {block.list && (
              <ul className="list-disc pl-5 space-y-1 text-neutral-400">
                {block.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}

            {block.footer && (
              <p className="mt-4 text-neutral-400">{block.footer}</p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
