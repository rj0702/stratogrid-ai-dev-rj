// "use client";
// import { motion } from "framer-motion";

// export default function About() {
//   return (
//     <section className="bg-black text-white py-20 px-8">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         viewport={{ once: true }}
//         className="max-w-4xl mx-auto text-center mb-12"
//       >
//         <h3 className="text-neutral-500 text-md tracking-wider">About</h3>
//         <h2 className="text-5xl font-bold">Stratogrid</h2>
//       </motion.div>

//       <div className="max-w-4xl mx-auto space-y-10 text-neutral-300">
//         {[
//           {
//             heading: "AI-Augmented Leadership Starts Here",
//             content:
//               "Stratogrid gives leaders a living pulse of their business—and the insights to lead with confidence. With real-time clarity and GPT-driven intelligence, you’ll never have to fly blind again.",
//           },
//           {
//             heading: "What We Deliver",
//             list: [
//               "Clarity on performance and priorities – AI reveals what’s working, what’s drifting, and what needs attention.",
//               "Early detection of risk – Identify silos, duplicated issues, and cross-functional bottlenecks before they impact results.",
//               "Proactive alerts – Spot anomalies and strategic drift before KPIs or OKRs collapse.",
//             ],
//           },
//           {
//             heading: "How It Works",
//             list: [
//               "Visual intelligence without the noise – From UMAP to SOM to Voronoi, we transform your data into AI-labeled clusters—no dashboard deciphering required.",
//               "Dynamic semantic mapping – Your enterprise mapped in real time, continuously updated from meetings, messages, and milestones.",
//               "Agentic AI readiness scores – Pinpoint where to deploy RPA, copilots, and intelligent assistants for maximum impact.",
//             ],
//           },
//           {
//             heading: "Built for the Real World",
//             list: [
//               "Seamless integration – Connect with your internal systems: email, chat, KPIs, incidents, ticketing, and ERP.",
//               "Enterprise-grade security – Fully compliant with SEC, FINRA, and GDPR; secure by design.",
//               "Always evolving – Learns and adapts with your organization, ensuring insights stay relevant.",
//             ],
//             footer:
//               "Stratogrid distills thousands of signals into exactly what leaders need to know—right now.",
//           },
//         ].map((block, idx) => (
//           <motion.div
//             key={idx}
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.15 }}
//             viewport={{ once: true }}
//           >
//             <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
//               {block.heading}
//             </h3>

//             {block.content && (
//               <p className="text-neutral-400">{block.content}</p>
//             )}

//             {block.list && (
//               <ul className="list-disc pl-5 space-y-1 text-neutral-400">
//                 {block.list.map((item, i) => (
//                   <li key={i}>{item}</li>
//                 ))}
//               </ul>
//             )}

//             {block.footer && (
//               <p className="mt-4 text-neutral-400">{block.footer}</p>
//             )}
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }


"use client";

import { BrainCircuit, Radar, Workflow, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const aboutSections = [
  {
    title: "AI-Augmented Leadership",
    description:
      "Stratogrid gives leaders a living pulse of their business—and the insights to lead with confidence. With real-time clarity and GPT-driven intelligence, you’ll never have to fly blind again.",
    icon: BrainCircuit,
  },
  {
    title: "What We Deliver",
    list: [
      "Clarity on performance and priorities – AI reveals what’s working, what’s drifting, and what needs attention.",
      "Early detection of risk – Identify silos, duplicated issues, and cross-functional bottlenecks before they impact results.",
      "Proactive alerts – Spot anomalies and strategic drift before KPIs or OKRs collapse.",
    ],
    icon: Radar,
  },
  {
    title: "How It Works",
    list: [
      "Visual intelligence without the noise – From UMAP to SOM to Voronoi, we transform your data into AI-labeled clusters—no dashboard deciphering required.",
      "Dynamic semantic mapping – Your enterprise mapped in real time, continuously updated from meetings, messages, and milestones.",
      "Agentic AI readiness scores – Pinpoint where to deploy RPA, copilots, and intelligent assistants for maximum impact.",
    ],
    icon: Workflow,
  },
  {
    title: "Built for the Real World",
    list: [
      "Seamless integration – Connect with your internal systems: email, chat, KPIs, incidents, ticketing, and ERP.",
      "Enterprise-grade security – Fully compliant with SEC, FINRA, and GDPR; secure by design.",
      "Always evolving – Learns and adapts with your organization, ensuring insights stay relevant.",
    ],
    footer:
      "Stratogrid distills thousands of signals into exactly what leaders need to know—right now.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <section className="relative py-20 md:py-28 bg-black text-white">
      <div className="mx-auto max-w-6xl px-6">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          {/* <h3 className="text-neutral-500 text-md tracking-wider">About</h3> */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Meet <span className="text-emerald-400">Stratogrid</span>
          </h2>
          <p className="text-neutral-400 text-lg">
            We go beyond dashboards—transforming scattered data into{" "}
            <span className="text-white">real-time clarity</span> and{" "}
            <span className="text-white">actionable intelligence</span>.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {aboutSections.map((block, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-emerald-500/40 p-8 transition-all duration-300 "
            >
              {/* Icon + Title */}
              <div className="flex flex-row items-center gap-4 mb-6">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-xl bg-neutral-900 border border-neutral-800 group-hover:border-emerald-500/50 transition"> 
                {/* hover:-translate-y-1 */}
                  <block.icon className="h-8 w-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold">{block.title}</h3>
              </div>

              {/* Content */}
              {block.description && (
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {block.description}
                </p>
              )}

              {block.list && (
                <ul className="list-disc pl-5 space-y-2 text-neutral-400 text-sm leading-relaxed">
                  {block.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {block.footer && (
                <p className="mt-4 text-neutral-400 text-sm leading-relaxed italic">
                  {block.footer}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
