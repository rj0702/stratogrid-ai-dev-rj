// "use client";
// import { motion } from "framer-motion";
// import { Highlighter } from "./ui/highlighter";
// import Image from "next/image";

// export default function TrustBuilders() {
//   return (
//     <section className="bg-black text-white pt-20 pb-20 px-8">
//       <div className="max-w-6xl mx-auto text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold mb-4">
//           Built for{" "}
//           <Highlighter action="underline" iterations={4} color="#009966">
//             Leaders
//           </Highlighter>{" "}
//           who can&apos;t afford to{" "}
//           <Highlighter action="underline" iterations={4} color="#009966">
//             Guess!
//           </Highlighter>
//         </h2>
//         {/* <p className="text-neutral-400 max-w-2xl mx-auto">
//           Got questions? We&apos;ve got answers. Check out our frequently asked
//           questions section to find valuable insights into our processes,
//           pricing, and more. Transparency is at the core of our client
//           interactions.
//         </p> */}
//       </div>

//       {/* 3 items animated with delay */}
//       <div className="max-w-7xl mx-auto flex flex-row flex-wrap justify-center items-center gap-20 text-center">
//         {[
//           {
//             img: "/compliance.png",
//             text: "SEC / FINRA / GDPR Compliant",
//           },
//           {
//             img: "/ai.png",
//             text: "Powered by GPT-4o, UMAP, PyTorch, ArcGIS",
//           },
//           {
//             img: "/ceo.png",
//             text: "Built by 20+ Year Enterprise IT Leader",
//           },
//         ].map((item, idx) => (
//           <motion.div
//             key={idx}
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15 }}
//             viewport={{ once: true }}
//             className="flex flex-col items-center"
//           >
//             <Image src={item.img} alt="icon" width={256} height={256} quality={100} className="w-24 h-24 mb-4" />
//             <p className="text-neutral-400 text-sm font-medium">{item.text}</p>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }

"use client";
import { motion } from "framer-motion";
// import { Highlighter } from "./ui/highlighter";
import { ShieldCheck, Brain, UserCheck } from "lucide-react";

const trustItems = [
  {
    title: "Compliance First",
    description: "SEC / FINRA / GDPR Compliant — enterprise-grade security by design.",
    icon: ShieldCheck,
  },
  {
    title: "Powered by AI",
    description: "Built on GPT-4o, UMAP, PyTorch, and ArcGIS for cutting-edge intelligence.",
    icon: Brain,
  },
  {
    title: "Proven Leadership",
    description: "Created by an enterprise IT leader with 20+ years of experience.",
    icon: UserCheck,
  },
];

export default function TrustBuilders() {
  return (
    <section className="relative py-20 md:py-32 bg-black text-white">
      <div className="max-w-6xl mx-auto text-center mb-16 px-6">
        {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto my-8"
            >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Built for <span className='text-emerald-500'>Leaders</span> who can&apos;t afford to Guess.
            </h2>
        </motion.div> */}
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Built for{" "}
          <span className="text-emerald-400">Leaders </span>
          who can&apos;t afford to{" "}
          <span className="text-emerald-400">Guess.</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 px-6">
        {trustItems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15 }}
            viewport={{ once: true }}
            className=" group relative rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-emerald-500/40 p-8 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center"
          >
            <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-neutral-900 border border-neutral-800 group-hover:border-emerald-500/50 transition">
              <item.icon className="h-8 w-8 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
