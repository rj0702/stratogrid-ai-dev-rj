// 'use client'
// import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
// // import Image from 'next/image';

// interface Particle {
//   x: number;
//   y: number;
//   vx: number;
//   vy: number;
//   size: number;
//   life: number;
// }

// interface IconPosition {
//   transformX: number;
//   transformY: number;
//   svgX: number;
//   svgY: number;
// }

// interface OuterIcon {
//   id: number;
//   src: string;
// }

// const IconWrapper = ({ children, className = "", isHighlighted = false, isActive = false }: any) => (
//   <div
//     className={`
//       backdrop-blur-xl rounded-md flex items-center justify-center border
//       ${isHighlighted
//         ? 'bg-gray-100/80 border-green-400/50 shadow-green-400/80 shadow-2xs animate-breathing-glow'
//         : `dark:bg-white/5 bg-white/60 dark:border-white/20 border-gray-300/60 ${!isActive && 'animate-float'}`
//       }
//       ${isActive && 'border-green-400/60'}
//       ${className}
//     `}
//     style={{
//       transform: isActive ? 'scale(1.1)' : 'scale(1)',
//       backgroundColor: isActive 
//         ? 'rgba(6, 45, 33, 0.2)' 
//         : 'rgba(255, 255, 255, 0.05)',
//       transition: 'transform 0.8s ease-in-out, background-color 0.8s ease-in-out, border-color 0.8s ease-in-out'
//     }}
//   >
//     {children}
//   </div>
// );

// const IconGrid = () => {
//   const [activeId, setActiveId] = useState<number>(1);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const particlesRef = useRef<Particle[]>([]);

//   // Your custom icons
//   const icons = [
//     "/icons/slack.png", "/icons/jira.png", "/icons/aws.png", "/icons/teams.png",
//     "/icons/gmail.png", "/icons/docs.png", "/icons/excel.png",
//     "/icons/powerbi.png", "/icons/oracle.png", "/icons/sap.png", "/icons/thingworx.png"
//   ];

//   const outerIcons = useMemo((): OuterIcon[] =>
//     icons.map((src, i) => ({ id: i + 1, src }))
//   , [icons]);

//   const radius = 95;
//   const svgSize = 240;
//   const svgCenter = svgSize / 2;
//   const numIcons = outerIcons.length;

//   const getIconPosition = useCallback((index: number): IconPosition => {
//     const angle = (-90 + index * (360 / numIcons)) * (Math.PI / 180);
//     return {
//       transformX: radius * Math.cos(angle),
//       transformY: radius * Math.sin(angle),
//       svgX: svgCenter + radius * Math.cos(angle),
//       svgY: svgCenter + radius * Math.sin(angle),
//     };
//   }, [numIcons, radius, svgCenter]);

//   // Particle animation
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     let animationFrameId: number;
//     const render = () => {
//       ctx.clearRect(0, 0, svgSize, svgSize);
//       particlesRef.current.forEach((p, index) => {
//         p.x += p.vx;
//         p.y += p.vy;
//         p.life -= 1;
//         if(p.life <= 0) {
//           particlesRef.current.splice(index, 1);
//         } else {
//           ctx.beginPath();
//           ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2, false);
//           ctx.fillStyle = `rgba(0, 230, 161, ${p.life / 60})`;
//           ctx.fill();
//         }
//       });
//       animationFrameId = window.requestAnimationFrame(render);
//     };
//     render();
//     return () => window.cancelAnimationFrame(animationFrameId);
//   }, []);

//   // Active icon loop + particle emission
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveId(prevId => {
//         const currentIndex = outerIcons.findIndex(icon => icon.id === prevId);
//         const nextIndex = (currentIndex + 1) % outerIcons.length;
//         const pos = getIconPosition(nextIndex);
//         const iconCenterX = svgCenter + pos.transformX;
//         const iconCenterY = svgCenter + pos.transformY;
//         for (let i = 0; i < 20; i++) {
//           particlesRef.current.push({
//             x: iconCenterX,
//             y: iconCenterY,
//             vx: (Math.random() - 0.5) * 2,
//             vy: (Math.random() - 0.5) * 2,
//             size: Math.random() * 2 + 1,
//             life: Math.random() * 60
//           });
//         }
//         return outerIcons[nextIndex].id;
//       });
//     }, 2500);
//     return () => clearInterval(interval);
//   }, [outerIcons, getIconPosition, svgCenter]);

//   return (
//     <div className="relative w-[240px] h-[240px]">
//       <canvas ref={canvasRef} width={svgSize} height={svgSize} className="absolute top-0 left-0 pointer-events-none z-10"></canvas>

//       {/* Glow connections */}
//       <svg width={svgSize} height={svgSize} className="absolute top-0 left-0">
//         <defs>
//           <filter id="glow_v6">
//             <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
//             <feMerge>
//               <feMergeNode in="coloredBlur" />
//               <feMergeNode in="SourceGraphic" />
//             </feMerge>
//           </filter>
//         </defs>
//         <g>
//           {outerIcons.map((icon1, i) => {
//             const p1 = getIconPosition(i);
//             return outerIcons.map((icon2, j) => {
//               if (i >= j) return null;
//               const p2 = getIconPosition(j);
//               const isLineActive = activeId === icon1.id || activeId === icon2.id;
//               return (
//                 <line
//                   key={`line-${i}-${j}`}
//                   x1={p1.svgX} y1={p1.svgY}
//                   x2={p2.svgX} y2={p2.svgY}
//                   strokeWidth="1.5"
//                   style={{
//                     stroke: isLineActive ? '#00e6a1' : '#6B7280',
//                     opacity: isLineActive ? 0.8 : 0.15,
//                     filter: isLineActive ? 'url(#glow_v6)' : 'none',
//                     transition: 'all 1.2s ease-in-out'
//                   }}
//                   className="dark:stroke-gray-600"
//                 />
//               );
//             });
//           })}
//         </g>
//       </svg>

//       {/* Center core */}
//       {/* <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
//         <IconWrapper className="w-16 h-16 overflow-hidden" isHighlighted={true}>
//           <div className="w-16 h-16 " >
//             <Image src="/favicon.png" alt="Stratogrid Logo" width={295} height={300} className="object-contain w-16 h-16 overflow-hidden" />
//           </div>
//         </IconWrapper>
//       </div> */}

//       {/* Orbiting icons */}
//       {outerIcons.map((icon, i) => {
//         const { transformX, transformY } = getIconPosition(i);
//         const isActive = activeId === icon.id;
//         return (
//           <div
//             key={icon.id}
//             className="absolute z-20"
//             style={{
//               top: "50%",
//               left: "50%",
//               transform: `translate(${transformX}px, ${transformY}px)`,
//               transition: 'transform 1.5s cubic-bezier(0.22, 1, 0.36, 1)'
//             }}
//           >
//             <div className="-translate-x-1/2 -translate-y-1/2 relative">
//               <div
//                 className="absolute inset-[-20px] rounded-full blur-2xl"
//                 style={{
//                   backgroundColor: "#00e6a137",
//                   opacity: isActive ? 1 : 0,
//                   transition: 'opacity 0.8s ease-in-out'
//                 }}
//               />
//               <IconWrapper className="w-8 h-8" isActive={isActive}>
//                 <img src={icon.src} alt="icon" className="w-8 h-8 object-contain" />
//               </IconWrapper>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default function NexusOrbSup() {
//   return (
//     <div className="w-full h-60 flex items-center justify-center font-sans p-2 overflow-hidden">
//       <IconGrid />
//     </div>
//   );
// }
