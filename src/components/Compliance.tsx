// "use client";

// import { motion, useMotionValue, useTransform, useAnimationFrame } from "framer-motion";
// import React, { useRef, useEffect } from "react";
// import Image from "next/image";

// const wrap = (min: number, max: number, v: number) => {
//   const rangeSize = max - min;
//   return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
// };

// export default function Compliance() {
//   const clients = [
//     { id: 1, name: "SEC", image: "/compliance/sec.png" },
//     { id: 2, name: "FINRA", image: "/compliance/finra.png" },
//     { id: 3, name: "GDPR", image: "/compliance/gdpr.png" },
//     { id: 4, name: "SOX", image: "/compliance/sox.png" },
//     { id: 5, name: "HIPAA", image: "/compliance/hipaa2.png" },
//   ];

//   const marqueeClients = [...clients, ...clients, ...clients]; // More copies for seamless effect

//   const baseX = useMotionValue(0);
//   const unitWidth = useMotionValue(0);
//   const containerRef = useRef<HTMLDivElement>(null);

//   const x = useTransform([baseX, unitWidth], ([v, w]) => {
//     const width = Number(w) || 1;
//     const offset = Number(v) || 0;
//     return `${-wrap(0, width, offset)}px`;
//   });

//   useEffect(() => {
//     const updateWidth = () => {
//       if (containerRef.current) {
//         unitWidth.set(containerRef.current.scrollWidth / 3);
//       }
//     };

//     updateWidth();
//     window.addEventListener("resize", updateWidth);
//     return () => window.removeEventListener("resize", updateWidth);
//   }, []);

//   useAnimationFrame((_, delta) => {
//     const dt = delta / 1000;
//     const speed = 30; // pixels per second, adjust as needed
//     baseX.set(baseX.get() + speed * dt);
//   });

//   return (
//     <section className="relative w-full pt-24 pb-16 overflow-hidden bg-black">
//       <div className="text-center mb-12 px-4 z-20 relative">
//         <h2 className="text-3xl md:text-4xl font-bold mb-4">
//           Regulatory <span className="text-emerald-400">Compliance</span>
//         </h2>
//         <p className="text-neutral-400 text-lg">
//           Built for enterprises that demand{" "}
//           <span className="text-white">trust</span> and{" "}
//           <span className="text-white">accountability</span>.
//         </p>
//       </div>

//       {/* Fade edges */}
//       <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
//       <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-black via-black/80 to-transparent z-10" />

//       {/* Marquee */}
//       <div ref={containerRef} className="overflow-hidden w-full">
//         <motion.div
//           className="flex items-center will-change-transform"
//           style={{ x }}
//         >
//           {marqueeClients.map((client, index) => (
//             <div
//               key={client.id + "-" + index}
//               className="flex flex-col items-center min-w-[140px] md:mx-12"
//             >
//               <div className="relative w-32 h-16 flex items-center justify-center">
//                 <Image
//                   src={client.image}
//                   alt={client.name}
//                   fill
//                   className="object-contain grayscale opacity-80 group-hover:opacity-100 transition-all duration-300"
//                 />
//               </div>
//               <p className="text-neutral-400 text-xs mt-2">{client.name}</p>
//             </div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion, useMotionValue, useTransform, useAnimationFrame } from "framer-motion";
import React, { useRef, useEffect } from "react";
import Image from "next/image";

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface Client {
  id: number;
  name: string;
  image: string;
}

export default function Compliance() {
  const clients: Client[] = [
    { id: 1, name: "SEC", image: "/compliance/sec1.png" },
    { id: 2, name: "FINRA", image: "/compliance/finra.png" },
    { id: 3, name: "GDPR", image: "/compliance/gdpr.png" },
    { id: 4, name: "SOX", image: "/compliance/sox.png" },
    { id: 5, name: "HIPAA", image: "/compliance/hipaa2.png" },
  ];

  const baseX = useMotionValue(0);
  const unitWidth = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);

  const x = useTransform([baseX, unitWidth], ([v, w]) => {
    const width = Number(w) || 1;
    const offset = Number(v) || 0;
    return `${-wrap(0, width, offset)}px`;
  });

  useEffect(() => {
    const updateWidth = () => {
      if (blockRef.current) {
        const totalWidth = blockRef.current.scrollWidth;
        unitWidth.set(totalWidth / 3); // We show 1/3 of the repeated block
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, [unitWidth]);

  useAnimationFrame((_, delta) => {
    const dt = delta / 1000;
    const speed = 30; // pixels per second
    baseX.set(baseX.get() + speed * dt);
  });

  return (
    <section className="relative w-full pt-24 pb-16 overflow-hidden bg-black">
      <div className="text-center mb-12 px-4 z-20 relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Regulatory <span className="text-emerald-400">Compliance</span>
        </h2>
        <p className="text-neutral-400 text-lg">
          Built for enterprises that demand{" "}
          <span className="text-white">trust</span> and{" "}
          <span className="text-white">accountability</span>.
        </p>
      </div>

      {/* Fade edges */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-black via-black/80 to-transparent z-10" />

      {/* Marquee */}
      <div ref={containerRef} className="overflow-hidden w-full">
        <motion.div
          ref={blockRef}
          className="flex items-center will-change-transform"
          style={{ x }}
        >
          {Array.from({ length: 3 }).map((_, copyIndex) => (
            <React.Fragment key={copyIndex}>
              {clients.map((client) => (
                <div
                  key={client.id + "-" + copyIndex}
                  className="flex flex-col items-center min-w-[140px] md:mx-12"
                >
                  <div className="relative w-32 h-16 flex items-center justify-center">
                    <Image
                      src={client.image}
                      alt={client.name}
                      fill
                      className="object-contain grayscale opacity-80 group-hover:opacity-100 transition-all duration-300"
                    />
                  </div>
                  <p className="text-neutral-400 text-xs mt-2">{client.name}</p>
                </div>
              ))}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

