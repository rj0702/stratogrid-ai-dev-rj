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

// const OPEN_SCALE = 0.9;
// const MAX_VH = 0.9;
// const MAX_VW = 0.9;

// const Page = React.forwardRef<
//   HTMLDivElement,
//   { src: string; alt: string; w: number; h: number }
// >(({ src, alt, w, h }, ref) => (
//   <div ref={ref} className="flex items-center justify-center bg-transparent">
//     <Image
//       src={src}
//       alt={alt}
//       width={w}
//       height={h}
//       className="w-full h-full object-contain"
//       unoptimized
//     />
//   </div>
// ));
// Page.displayName = "Page";

// function useBookSize(naturalW: number, naturalH: number) {
//   const [size, setSize] = useState({ w: naturalW, h: naturalH });

//   useEffect(() => {
//     const compute = () => {
//       const vw = window.innerWidth;
//       const vh = window.innerHeight;

//       const maxW = vw * MAX_VW;
//       const maxH = vh * MAX_VH;

//       const aspect = naturalW / naturalH;
//       let h = Math.min(maxH, Math.floor(maxW / aspect));
//       let w = Math.floor(h * aspect);

//       if (w % 2) w -= 1;
//       if (h % 2) h -= 1;

//       setSize({ w: Math.max(240, w), h: Math.max(320, h) });
//     };

//     compute();
//     window.addEventListener("resize", compute);
//     return () => window.removeEventListener("resize", compute);
//   }, [naturalW, naturalH]);

//   return size;
// }

// export default function Founder() {
//   const [isOpen, setIsOpen] = useState(false);

//   const NATURAL_W = 800;
//   const NATURAL_H = 1400;
//   const { w, h } = useBookSize(NATURAL_W, NATURAL_H);

//   const flipOptions = useMemo(
//     () => ({
//       width: w,
//       height: h,
//       size: "fixed" as const,
//       showCover: true,
//       usePortrait: false,
//       flippingTime: 600,
//       drawShadow: true,
//       maxShadowOpacity: 0.25,
//       startZIndex: 10,
//       autoSize: false,
//       disableFlipByClick: false,
//       useMouseEvents: true,
//       showPageCorners: true,
//       mobileScrollSupport: true,
//     }),
//     [w, h]
//   );

//   return (
//     <section className="grid grid-cols-1 md:grid-cols-2 mx-auto gap-8 md:gap-16 lg:gap-24 px-4 py-16 max-w-7xl">
//       {/* Left: Book thumbnail (always stays in grid, keeps height stable) */}
//       <div className="flex justify-center items-center relative">
//         <button
//           onClick={() => setIsOpen(true)}
//           className={`cursor-pointer transition-opacity duration-300 ${
//             isOpen ? "opacity-50" : "opacity-100"
//           }`}
//         >
//           <Image
//             src={PAGES[0]}
//             alt="Book Cover"
//             width={Math.round(NATURAL_W * 0.35)}
//             height={Math.round(NATURAL_H * 0.35)}
//             className="rounded-lg shadow-xl object-contain"
//             unoptimized
//           />
//         </button>
//       </div>

//       {/* Right: Info */}
//       <div className="flex flex-col justify-center">
//         <h2 className="text-3xl font-bold mb-4">Grade N</h2>
//         <p className="text-lg text-gray-300 mb-2">Subtitle goes here</p>
//         <p className="text-base text-gray-400">
//           Some more information about the book, description, etc.
//         </p>
//       </div>

//       {/* Overlay Flipbook (appears above, doesn't replace grid) */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             key="overlay"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
//           >
//             {/* Close button */}
//             <button
//               onClick={() => setIsOpen(false)}
//               className="absolute top-20 right-70 text-white bg-neutral-800/80 hover:bg-neutral-700 p-2 rounded-full"
//             >
//               <X size={22} />
//             </button>

//             {/* Flipbook in center */}
//             <motion.div
//               initial={{ scale: OPEN_SCALE, opacity: 0.9 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: OPEN_SCALE, opacity: 0 }}
//               transition={{ duration: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
//               style={{ maxWidth: "90vw", maxHeight: "85vh" }}
//               className="shadow-2xl"
//             >
//               <HTMLFlipBook {...flipOptions}>
//                 {PAGES.map((src, i) => (
//                   <Page
//                     key={`page-${i}`}
//                     src={src}
//                     alt={`Page ${i}`}
//                     w={w}
//                     h={h}
//                   />
//                 ))}
//               </HTMLFlipBook>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }

// import Founder from '@/components/Founder'
import Founder2 from '@/components/Founder2'
import React from 'react'

function FounderPage() {
  return (
    <section className='overflow-hidden bg-black'>
        <Founder2/>
        {/* <Founder/> */}
    </section>
  )
}

export default FounderPage