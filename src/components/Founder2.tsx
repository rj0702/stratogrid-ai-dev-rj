// "use client";

// import Image from "next/image";

// export default function Founder2() {
//   return (
//     <section className="font-sans relative text-white">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 md:p-8">
//         {/* Left: full div image */}
//         <div className="relative w-full h-[500px]">
//           <Image
//             src="/bg.png"
//             alt="BG"
//             fill
//             priority
//             className="object-cover object-top rounded-lg z-10"
//           />
//         </div>

//         {/* Right: text */}
//         <div className="flex flex-col justify-start items-start">
//           <p className="text-neutral-500 font-medium text-xl">Meet</p>
//           <h1 className="text-white text-7xl font-bold leading-tight">
//             <span className="text-emerald-500">Balaji<br /></span>Sivakumar
//           </h1>
//           <p className="text-neutral-500 text-sm pt-4 max-w-xl leading-relaxed">
//             Human civilization refers to the overall development and progress of
//             human society. Design, as a discipline and art form, plays an
//             important role in promoting and influencing human civilization.
//             Design permeates the realms of human production, life, and culture,
//             shaping various aspects of human society through creative thinking
//             and practice. Design is not just about creating the appearance of
//             objects.
//           </p>
//           <Image
//             src="/laurel.png"
//             alt="laurel"
//             width={280}
//             height={84}
//             className="object-contain pt-8 mx-auto sm:mx-0"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }
'use client';
import React, { useEffect, useMemo, useState, useRef  } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { X, ArrowLeft, ArrowDown, ArrowUpRight, MousePointerClick } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// interface FlipBookProps {
//   width: number;
//   height: number;
//   size?: "stretch" | "fixed";
//   showCover?: boolean;
//   usePortrait?: boolean;
//   flippingTime?: number;
//   drawShadow?: boolean;
//   maxShadowOpacity?: number;
//   autoSize?: boolean;
//   showPageCorners?: boolean;
//   mobileScrollSupport?: boolean;
//   children: React.ReactNode;
// }

const HTMLFlipBook = dynamic(() => import("react-pageflip"), { ssr: false });

// const HTMLFlipBook: any = dynamic(() => import("react-pageflip"), {
//   ssr: false,
// });

const PAGES = [
  "/book/cover.png",
  "/book/page1.png",
  "/book/page2.png",
  "/book/page3.png",
  "/book/page4.png",
  "/book/back.png",
];

// Page aspect ratio
const NATURAL_W = 1000;
const NATURAL_H = 1400;
const PAGE_RATIO = NATURAL_W / NATURAL_H;

const Page = React.forwardRef<HTMLDivElement, { src: string; alt: string }>(
  ({ src, alt }, ref) => (
    <div ref={ref} className="w-full h-full relative">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain"
        unoptimized
      />
    </div>
  )
);
Page.displayName = "Page";

export default function Founder2() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);
  const [dims, setDims] = useState({ w: 600, h: 900 });

  useEffect(() => {
    const handleResize = () => {
      const vh = window.innerHeight;
      const scaleFactor = window.innerWidth < 768 ? 0.6 : 0.9; // 📌 0.6 mobile, 0.8 desktop
    const targetH = vh * scaleFactor; // scale to viewport height
      const targetW = targetH * PAGE_RATIO;

      setDims({ w: Math.floor(targetW), h: Math.floor(targetH) });
      setIsPortrait(window.innerWidth < 768); // portrait for mobile
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const flipOptions = useMemo(
    () => ({
      width: dims.w,
      height: dims.h,
      size: "fixed" as const,
      showCover: true,
      usePortrait: isPortrait,
      flippingTime: 600,
      drawShadow: true,
      maxShadowOpacity: 0.25,
      autoSize: false,
      showPageCorners: true,
      mobileScrollSupport: true,
    }),
    [dims, isPortrait]
  );



  
    return (
        <section className="font-sans relative text-white max-w-7xl mx-auto ">
           <div className="absolute z-0 w-full md:w-[710px] lg:w-[950px]">
             <Image
            src="/bg-Copy2.png"
            alt="BG"
            width={950}
            height={1400}
            priority
            unoptimized
            className="object-cover object-top rounded-lg z-0"
            />
           </div>


<Link href="/" className="absolute flex flex-row gap-1 mt-16 text-neutral-500 hover:text-neutral-200 z-20 px-4 cursor-pointer"><ArrowLeft size={22} />Back</Link>

            <div className="flex flex-col sm:flex-col justify-center items-center z-10 relative">
{/* Scroll Down Indicator - Sticks to top until next section */}
  <div className="absolute sticky top-0 md:top-4 flex justify-center items-center py-4 bg-gradient-to-b from-black/80 to-transparent">
    <p className="select-none animate-bounce flex flex-row font-semibold gap-1 text-white bg-neutral-200/30 rounded-full z-20 px-8 py-2 backdrop-blur-sm">
      <ArrowDown size={22} /> Scroll down to read the article
    </p>
  </div>                        
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 md:p-8 z-10 mx-4">
         {/* Left: full div image */}
          <div className="relative w-full h-[200px] sm:h-[500px]">
            </div>

        {/* Right: text */}
        <div className="flex flex-col justify-start items-start py-6 z-10">
          <p className="text-neutral-500 font-medium text-xl">Meet</p>
          <h1 className="text-white text-5xl sm:text-8xl md:text-6xl lg:text-8xl font-bold tracking-tight">
            <span className="text-emerald-500">Balaji<br /></span>Sivakumar
          </h1>
          <p className="text-justify text-neutral-500 text-sm pt-4 max-w-xl leading-relaxed">
            Founder of Stratogrid.ai, I live where algorithms meet armbars. Jiu Jitsu sharpens my instinct to find leverage under pressure, enterprise AI gave me the tools to turn complexity into clarity. I travel to expand perspective, I keep dogs close to stay grounded. At Stratogrid, that mix becomes our edge—discipline, adaptability, and relentless execution to outmaneuver chaos and deliver decisions leaders can trust.
          </p>
          <Image
            src="/laurel1.png"
            alt="laurel"
            width={280}
            height={84}
            className="object-contain pt-8 mx-auto sm:mx-0"
          />
        </div>
            </div>

            </div>

                    


            <section className="grid grid-cols-1 md:grid-cols-2 mx-auto gap-10 md:gap-16 lg:gap-24 px-6 py-12 sm:pb-20 sm:pt-32 max-w-7xl bg-black text-white">
      {/* Left: Book thumbnail */}
      <div className="flex flex-col items-center justify-center text-center relative space-y-4">
        
        <button
          onClick={() => setIsOpen(true)}
          className={`cursor-pointer transition-transform duration-300 hover:scale-105 ${
            isOpen ? "opacity-50" : "opacity-100"
          }`}
        >
          <Image
            // src={PAGES[0]}
            src="/book/magzine-mockup.png"
            alt="Book Cover"
            width={Math.round(NATURAL_W * 0.28)} // 🔹 reduced by ~10%
            height={Math.round(NATURAL_H * 0.28)}
            className="rounded-xl shadow-2xl object-contain"
            //  border border-neutral-800
            unoptimized
          />
        </button>

    <div className="absolute left-50 inset-0 flex items-center justify-center pointer-events-none">
  <motion.div
    animate={{ scale: [1, 1.25, 1] }}
    transition={{
      duration: 1,
      ease: "easeInOut",
      repeat: Infinity,
    }}
  >
    <MousePointerClick
      size={64}
      className="text-white drop-shadow-lg"
    />
  </motion.div>
</div>


        <p className="text-sm text-emerald-400">
          Click the magazine to read it
        </p>
      </div>

      {/* Right: Info */}
      <div className="flex flex-col justify-start sm:my-12 text-start md:text-left space-y-3 z-10">
        {/* <p className="text-neutral-500 text-sm leading-relaxed max-w-md">
          Founder & CEO
        </p> */}
        <h2 className="text-3xl md:text-5xl font-bold">
          <span className="text-emerald-400">TradeFlock</span> Magazine
        </h2>
        <p className="text-neutral-200 font-medium text-lg max-w-lg">
          Vol 09 | Issue 27 | September 2025 
        </p>
        <p className="text-justify text-neutral-500 text-sm leading-relaxed max-w-md mx-auto md:mx-0">
          Stratogrid.ai is built like a neural map for the enterprise—an algorithmic fight plan against chaos. We fuse UMAP, SOM, and generative AI to expose blind spots, decode risks, and surface clarity in real time. Think of it as Jiu Jitsu for strategy: disciplined, adaptive, relentless. From compliance to execution, Stratogrid submits uncertainty and empowers leaders to act with precision, speed, and confidence.
        </p>
        
        <a
          href="https://tradeflock.com/most-visionary-tech-leaders-2025/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 w-fit text-md font-semibold hover:text-emerald-400 hover:underline underline-offset-2 transition-all duration-300"
        >
          View on TradeFlock
          <ArrowUpRight size={16} />
        </a>
      </div>

      {/* Overlay Flipbook */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-90 flex items-center justify-center bg-black"
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white bg-neutral-800/80 hover:bg-neutral-700 p-2 rounded-full shadow-lg"
            >
              <X size={22} />
            </button>

            {/* Flipbook (unchanged animation) */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0.9 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
              className="shadow-2xl"
            >
              <HTMLFlipBook
                {...flipOptions}
                className="flipbook"
                style={{}}
                startPage={0}
                minWidth={300}
                minHeight={400}
                maxWidth={1200}
                maxHeight={1600}
                drawShadow={true}
                flippingTime={600}
                usePortrait={isPortrait}
                showPageCorners={true}
                mobileScrollSupport={true}
                startZIndex={0}
                clickEventForward={true}
                useMouseEvents={true}
                swipeDistance={30}
                disableFlipByClick={false}
              >
                {PAGES.map((src, i) => (
                  <Page key={`page-${i}`} src={src} alt={`Page ${i}`} />
                ))}
              </HTMLFlipBook>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
        </section>
    );
}
