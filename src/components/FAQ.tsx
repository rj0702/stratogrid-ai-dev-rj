"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import faqData from "@/data/faq.json";
import { Highlighter } from "./ui/highlighter";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const featuredFaqs = faqData.filter(faq => faq.isFeatured);

  return (
    <section className="bg-black text-white py-20 px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Your Questions. {" "}
                                        <Highlighter action="underline" iterations={4} color="#009966">
                                          Answered.
                                        </Highlighter>
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          Got questions? We&apos;ve got answers. Check out our frequently asked
          questions section to find valuable insights into our processes,
          pricing, and more. Transparency is at the core of our client
          interactions.
        </p>
      </div>

      <div className="max-w-3xl mx-auto mt-12 space-y-4">
        {featuredFaqs.map((faq, index) => (
          <div
            key={index}
            className="border border-neutral-800 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full flex justify-between items-center text-left px-6 py-4 focus:outline-none bg-neutral-900 hover:bg-neutral-800 transition-colors"
            >
              <span className="font-medium">{faq.question}</span>
              <motion.span
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                ▼
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 bg-neutral-900 text-neutral-400 text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
