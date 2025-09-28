
// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import dynamic from "next/dynamic";
// import Image from "next/image";
// import { X } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// const HTMLFlipBook: any = dynamic(() => import("react-pageflip"), {
//   ssr: false,
// });

// const PAGES = [
//   "/book/cover.png",
//   "/book/page1.png",
//   "/book/page2.png",
//   "/book/page3.png",
//   "/book/page4.png",
//   "/book/back.png",
// ];

// // Page aspect ratio
// const NATURAL_W = 1000;
// const NATURAL_H = 1400;
// const PAGE_RATIO = NATURAL_W / NATURAL_H;

// const Page = React.forwardRef<HTMLDivElement, { src: string; alt: string }>(
//   ({ src, alt }, ref) => (
//     <div ref={ref} className="w-full h-full relative">
//       <Image
//         src={src}
//         alt={alt}
//         fill
//         className="object-contain"
//         unoptimized
//       />
//     </div>
//   )
// );
// Page.displayName = "Page";

// export default function Founder() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isPortrait, setIsPortrait] = useState(false);
//   const [dims, setDims] = useState({ w: 600, h: 900 });

//   useEffect(() => {
//     const handleResize = () => {
//       const vh = window.innerHeight;
//       const targetH = vh * 0.7; // scale to viewport height
//       const targetW = targetH * PAGE_RATIO;

//       setDims({ w: Math.floor(targetW), h: Math.floor(targetH) });
//       setIsPortrait(window.innerWidth < 768); // portrait for mobile
//     };

//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const flipOptions = useMemo(
//     () => ({
//       width: dims.w,
//       height: dims.h,
//       size: "fixed" as const,
//       showCover: true,
//       usePortrait: isPortrait,
//       flippingTime: 600,
//       drawShadow: true,
//       maxShadowOpacity: 0.25,
//       autoSize: false,
//       showPageCorners: true,
//       mobileScrollSupport: true,
//     }),
//     [dims, isPortrait]
//   );

//   return (
//     <div className=" flex flex-col justify-center items-center w-full bg-black">
//         <h2 className="text-3xl md:text-4xl font-bold mt-8 px-6 text-center">
//           Get to know the <span className="text-emerald-400"> Founder</span>
//         </h2>
//     <section className="grid grid-cols-1 md:grid-cols-2 mx-auto gap-10 md:gap-16 lg:gap-24 px-6 py-12 sm:py-20 max-w-7xl bg-black text-white">
//       {/* Left: Book thumbnail */}
//       <div className="flex flex-col items-center justify-center text-center relative space-y-4">
        
//         <button
//           onClick={() => setIsOpen(true)}
//           className={`cursor-pointer transition-transform duration-300 hover:scale-105 ${
//             isOpen ? "opacity-50" : "opacity-100"
//           }`}
//         >
//           <Image
//             src={PAGES[0]}
//             // src="/book/magzine-mockup.png"
//             alt="Book Cover"
//             width={Math.round(NATURAL_W * 0.28)} // 🔹 reduced by ~10%
//             height={Math.round(NATURAL_H * 0.28)}
//             className="rounded-xl shadow-2xl object-contain"
//             //  border border-neutral-800
//             unoptimized
//           />
//         </button>
//         <p className="text-sm text-neutral-400">
//           Click the magazine to read it
//         </p>
//       </div>

//       {/* Right: Info */}
//       <div className="flex flex-col justify-start sm:my-12 text-start md:text-left space-y-3">
//         <p className="text-neutral-500 text-sm leading-relaxed max-w-md">
//           Founder & CEO
//         </p>
//         <h2 className="text-3xl md:text-4xl font-bold">
//           Balaji <span className="text-emerald-400"> Sivakumar</span>
//         </h2>
//         <p className="text-neutral-200 font-medium text-lg max-w-lg">
//           TradeFlock Magazine - Most Visonary Tech Leader 2025 
//         </p>
//         <p className="text-neutral-500 text-sm leading-relaxed max-w-md mx-auto md:mx-0">
//           Some more information about the book, description, etc. Styled
//           consistently with the FAQ section, using subtle gray tones and an
//           emerald accent for highlights.
//         </p>
//       </div>

//       {/* Overlay Flipbook */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             key="overlay"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black"
//           >
//             {/* Close button */}
//             <button
//               onClick={() => setIsOpen(false)}
//               className="absolute top-20 right-6 md:top-20 md:right-10 text-white bg-neutral-800/80 hover:bg-neutral-700 p-2 rounded-full shadow-lg"
//             >
//               <X size={22} />
//             </button>

//             {/* Flipbook (unchanged animation) */}
//             <motion.div
//               initial={{ scale: 0.9, opacity: 0.9 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.9, opacity: 0 }}
//               transition={{ duration: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
//               className="shadow-2xl"
//             >
//               <HTMLFlipBook {...flipOptions}>
//                 {PAGES.map((src, i) => (
//                   <Page key={`page-${i}`} src={src} alt={`Page ${i}`} />
//                 ))}
//               </HTMLFlipBook>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//     </div>
//   );
// }
