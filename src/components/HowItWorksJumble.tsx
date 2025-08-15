// // app/components/HowItWorksJumble.tsx
// "use client";

// import Image from "next/image";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useMemo, useRef } from "react";

// /**
//  * Put your icon files in /public/icons and list them here.
//  * PNG/SVG all fine.
//  */
// const ICONS = [
// "/icons/aws.png",
// "/icons/cloudtrail.png",
// "/icons/docs.png",
// "/icons/drive.png",
// "/icons/excel.png",
// "/icons/gmail.png",
// "/icons/jira.png",
// "/icons/notion.png",
// "/icons/oracle.png",
// "/icons/powerbi.png",
// "/icons/sap.png",
// "/icons/slack.png",
// "/icons/tableau.png",
// "/icons/teams.png",
// "/icons/thingworx.png",
// "/icons/zoom.png",
// //   "/icons/snowflake.png",
// //   "/icons/github.png",
// ];

// /** deterministic “random” so SSR/CSR match */
// const seedRand = (seed: number) => {
//   const x = Math.sin(seed) * 10000;
//   return x - Math.floor(x);
// };

// type IconPose = {
//   x0: number; // start (px)
//   y0: number;
//   x1: number; // end (px)
//   y1: number;
//   size: number;
// };

// export default function HowItWorksJumble() {
//   const sceneRef = useRef<HTMLDivElement>(null);

//   // Scroll progress for THIS section only.
//   const { scrollYProgress } = useScroll({
//     target: sceneRef,
//     offset: ["start center", "end start"], // animate while section is on screen
//   });

//   /**
//    * Geometry
//    * We keep a single sticky viewport (100vh). Inside it we position:
//    * - Dashed box near the top (jumble lives here)
//    * - Grid near the bottom (icons fly into these cells)
//    * All coordinates below are relative to this sticky viewport,
//    * so icons can tween between the two areas without measuring DOM.
//    */
//   const vw = 1200; // logical width for positioning math (scaled by CSS)
//   const vh = 800;  // logical height for positioning math (scaled by CSS)

//   // “Messy” dashed box (top)
//   const box = {
//     x: vw * 0.15,
//     y: vh * 0.12,
//     w: vw * 0.70,
//     h: vh * 0.40,
//   };

//   // Target grid (bottom)
//   const grid = {
//     x: vw * 0.18,
//     y: vh * 0.58,
//     w: vw * 0.64,
//     h: vh * 0.28,
//     cols: 6,
//     rows: 3,
//     gap: 16,
//   };

//   // Precompute icon start/end poses deterministically
//   const poses: IconPose[] = useMemo(() => {
//     const cells = grid.cols * grid.rows;
//     const n = Math.min(ICONS.length, cells);
//     const cellW = (grid.w - (grid.cols - 1) * grid.gap) / grid.cols;
//     const cellH = (grid.h - (grid.rows - 1) * grid.gap) / grid.rows;

//     return Array.from({ length: n }).map((_, i) => {
//       // random position INSIDE dashed box
//       const rx = seedRand(i + 1);
//       const ry = seedRand(i + 137);
//       const x0 = box.x + rx * (box.w - cellW);
//       const y0 = box.y + ry * (box.h - cellH);

//       // grid cell target
//       const col = i % grid.cols;
//       const row = Math.floor(i / grid.cols);
//       const x1 = grid.x + col * (cellW + grid.gap);
//       const y1 = grid.y + row * (cellH + grid.gap);

//       // icon size consistent with cell
//       const size = Math.min(cellW, cellH);

//       return { x0, y0, x1, y1, size };
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [ICONS.length]);

//   // Map scroll → interpolation factor (0..1)
//   const t = useTransform(scrollYProgress, [0.1, 0.6], [0, 1]); // when to start/end the move

//   return (
//     <section className="bg-black text-white">
//       {/* give space to scroll into/out of the scene */}
//       <div className="h-[220vh] relative" ref={sceneRef}>
//         {/* Sticky viewport where animation happens */}
//         <div
//           className="
//             sticky top-10 h-screen w-full 
//             flex items-center justify-center
//             "
//         >
//           {/* Logical canvas that scales responsively while keeping our math simple */}
//           <div
//             className="
//               relative
//               w-[min(92vw,1200px)]
//               aspect-[1200/800]
//               "
//           >
//             {/* ----- Dashed messy box ----- */}
//             <div
//               className="absolute border-2 border-dashed border-neutral-700 rounded-2xl bg-neutral-900/20 backdrop-blur-[2px]"
//               style={{
//                 left: `${(box.x / vw) * 100}%`,
//                 top: `${(box.y / vh) * 100}%`,
//                 width: `${(box.w / vw) * 100}%`,
//                 height: `${(box.h / vh) * 100}%`,
//               }}
//             />

//             {/* ----- Target grid frame (for context) ----- */}
//             <div
//               className="absolute rounded-2xl border border-neutral-800/60 bg-neutral-900/30 outline-1 outline-dashed outline-neutral-700"
//               style={{
//                 left: `${(grid.x / vw) * 100}%`,
//                 top: `${(grid.y / vh) * 100}%`,
//                 width: `${(grid.w / vw) * 100}%`,
//                 height: `${(grid.h / vh) * 100}%`,
//               }}
//             />

//             {/* Title labels (optional) */}
//             <div
//               className="absolute text-sm text-neutral-400 "
//               style={{ left: `${(grid.x / vw) * 100}%`, top: `${((grid.y - 28) / vh) * 100}%` }}
//             >
//               Structured view
//             </div>

//             {/* ----- Icons that fly from box → grid ----- */}
//             {poses.map((p, i) => {
//               const x = useTransform(t, [0, 1], [p.x0, p.x1]);
//               const y = useTransform(t, [0, 1], [p.y0, p.y1]);
//               const scale = useTransform(t, [0, 1], [0.9, 1]);

//               return (
//                 <motion.div
//                   key={ICONS[i]}
//                   style={{
//                     position: "absolute",
//                     left: 0,
//                     top: 0,
//                     x,
//                     y,
//                     scale,
//                     width: p.size,
//                     height: p.size,
//                     borderRadius: 12,
//                     boxShadow:
//                       "0 0 0 1px rgba(255,255,255,0.06), 0 10px 25px rgba(0,0,0,0.35)",
//                     background:
//                       "radial-gradient(100% 100% at 50% 0%, rgba(255,255,255,0.07), rgba(255,255,255,0.02))",
                    
//                   }}
//                 >
//                   <div className="relative w-full h-full rounded-xl overflow-hidden">
//                     <Image
//                       src={ICONS[i]}
//                       alt={`icon-${i}`}
//                       fill
//                       className="object-contain p-0"
//                       sizes="96px"
//                       priority={i < 8}
//                     />
//                   </div>
//                 </motion.div>
//               );
//             })}

//             {/* ----- Helper caption top-right like your mock ----- */}
//             <motion.div
//               className="absolute text-[13px] text-neutral-300 max-w-[220px]"
//               style={{
//                 left: "76%",
//                 top: "20%",
//                 opacity: useTransform(scrollYProgress, [0.05, 0.25], [0, 1]),
//               }}
//             >
//               <div className="italic">So, this is your data—</div>
//               <div>jumbled, cluttered, unorganized</div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
