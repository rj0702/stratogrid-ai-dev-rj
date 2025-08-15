"use client";
// import Image from "next/image";
import { motion } from "framer-motion";
import BookDemoButton from "@/components/BookDemoButton"
import { Highlighter } from "@/components/ui/highlighter";
// import { TextAnimate } from "./ui/text-animate";
import { NumberTicker } from "./ui/number-ticker";
import HeroImageWithHotspots from "./HeroHotspots";

// const headingWords = [
//   "AI-Powered",
//   "Strategic",
//   "Execution.",
//   <Highlighter key="highlightWord" action="highlight" color="#009966">
//     Visualized.
//   </Highlighter>,
// ];

// const wordAnimation = {
//   hidden: { opacity: 0, y: 20 },
//   visible: (i: number) => ({
//     opacity: 1,
//     y: 0,
//     transition: { delay: i * 0.08, duration: 0.5, ease: [0.42, 0, 0.58, 1] }, // cubic-bezier for 'easeOut'
//   }),
// };

export default function Hero() {
  return (
    <section className="relative bg-black text-white h-screen flex items-center">
      {/* Desktop/Tablet Background Image */}
      <motion.div 
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        viewport={{ once: true, amount: 0.4 }}
        className="absolute inset-0 left-[35%] hidden sm:block">
        {/* <Image
          src="/hero6.png"
          alt="Hero visualization"
          fill
          className="object-cover"
          priority
        /> */}
        <HeroImageWithHotspots />
        {/* Left fade gradient */}
        <div className="absolute inset-0 right-[40%] bg-gradient-to-l from-transparent to-black" />
        <div className="absolute inset-0 bottom-[90%] bg-gradient-to-t from-transparent to-black" />
        <div className="absolute inset-0 top-[65%] bg-gradient-to-b from-transparent to-black" />
      </motion.div>

      {/* Content container */}
      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-[60%_40%] lg:grid-cols-2 sm:gap-8 h-full">
        
        {/* Left Content */}
        <div className="flex flex-col justify-between h-fit sm:h-full sm:py-16">
          <div className=" px-4 space-y-6 mt-12 items-center text-center sm:text-left">
  <h1 className="text-3xl md:text-5xl font-bold leading-tight flex flex-wrap gap-x-2 justify-center sm:justify-start">
  {["AI-Powered", "Strategic", "Execution."].map((word, index) => (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: "easeOut" }}
    >
      {word}
    </motion.span>
  ))}

  <motion.span
    initial={{ opacity: 0, y: 0 }}
    animate={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.3 }}
    transition={{ delay: 3 * 0.08, duration: 0.45, ease: "easeOut" }}
  >
    <Highlighter action="highlight" color="#009966" animationDuration={1800}>
      Visualized.
    </Highlighter>
  </motion.span>
</h1>

  <motion.p 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
    viewport={{ once: true, amount: 0.4 }}
    className="text-neutral-400 max-w-md">
    Detect misalignment. Monitor sentiment. Drive real-time action.
  </motion.p>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
      viewport={{ once: true, amount: 0.4 }} 
      >
      <BookDemoButton />
    </motion.div>
</div>

          {/* Stats pinned to bottom */}
          <div className="hidden sm:grid grid-cols-3 gap-6 pt-12 sm:pt-40 pb-12 max-w-lg">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
              viewport={{ once: true, amount: 0.4 }}>
                <NumberTicker value={15} className="text-2xl font-bold text-white"/>
              {/* <p className="text-2xl font-bold">15</p> */}
              <p className="text-sm text-neutral-400 w-36">
                Identity and Access Control Gaps
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.3 }}
              viewport={{ once: true, amount: 0.4 }}>
                <NumberTicker value={23} className="text-2xl font-bold text-white"/>
              {/* <p className="text-2xl font-bold">15</p> */}
              <p className="text-sm text-neutral-400 w-36">
                Operational Misalignment
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.5 }}
              viewport={{ once: true, amount: 0.4 }}>
                <NumberTicker value={12} className="text-2xl font-bold text-white"/>
              {/* <p className="text-2xl font-bold">15</p> */}
              <p className="text-sm text-neutral-400 w-36">
                Technical Debt Clusters
              </p>
            </motion.div>
          </div>
        </div>

        {/* Mobile Image (only shown below md) */}
        <div className="relative w-full h-[400px] block sm:hidden">
        {/* Radial black overlay */}
        {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.9)_100%)] z-10 pointer-events-none" /> */}

        {/* Existing fades */}
        <div className="absolute inset-0 bg-radial from-transparent from-0% to-black z-10 pointer-events-none" />
        {/* <div className="absolute inset-0 bottom-[90%] bg-gradient-to-t from-transparent to-black z-10 pointer-events-none" /> */}

        {/* Image */}
        {/* <Image
          src="/hero6.png"
          alt="Hero visualization"
          fill
          className="object-cover rounded-lg"
          priority
        /> */}
        <HeroImageWithHotspots />
      </div>

      <div className="grid grid-cols-3 sm:hidden gap-6 px-8 item-center justify-center text-center">
            <div>
              <p className="text-2xl font-bold">15</p>
              <p className="text-xs text-neutral-500">
                Identity Access Control Gaps
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold">23</p>
              <p className="text-xs text-neutral-500">
                Operational Misalignment
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold">12</p>
              <p className="text-xs text-neutral-500">
                Technical Debt Clusters
              </p>
            </div>
          </div>


        {/* Empty column for desktop spacing */}
        <div className="hidden" />
      </div>
    </section>
  );
}
