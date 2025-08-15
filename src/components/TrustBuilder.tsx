"use client";
import { motion } from "framer-motion";
import { Highlighter } from "./ui/highlighter";
import Image from "next/image";

export default function TrustBuilders() {
  return (
    <section className="bg-black text-white pt-20 pb-20 px-8">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Built for{" "}
          <Highlighter action="underline" iterations={4} color="#009966">
            Leaders
          </Highlighter>{" "}
          who can&apos;t afford to{" "}
          <Highlighter action="underline" iterations={4} color="#009966">
            Guess!
          </Highlighter>
        </h2>
        {/* <p className="text-neutral-400 max-w-2xl mx-auto">
          Got questions? We&apos;ve got answers. Check out our frequently asked
          questions section to find valuable insights into our processes,
          pricing, and more. Transparency is at the core of our client
          interactions.
        </p> */}
      </div>

      {/* 3 items animated with delay */}
      <div className="max-w-7xl mx-auto flex flex-row flex-wrap justify-center items-center gap-20 text-center">
        {[
          {
            img: "/compliance.png",
            text: "SEC / FINRA / GDPR Compliant",
          },
          {
            img: "/ai.png",
            text: "Powered by GPT-4o, UMAP, PyTorch, ArcGIS",
          },
          {
            img: "/ceo.png",
            text: "Built by 20+ Year Enterprise IT Leader",
          },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <Image src={item.img} alt="icon" width={256} height={256} quality={100} className="w-24 h-24 mb-4" />
            <p className="text-neutral-400 text-sm font-medium">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
