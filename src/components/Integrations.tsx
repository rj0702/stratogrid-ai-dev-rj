// import Image from "next/image";
// import { cn } from '@/lib/utils'
// // import Link from 'next/link'

// const logoItems = [
//   { id: 1, src: "/icons/jira.png",       alt: "Gemini",      position: "left-top" },
//   { id: 2, src: "/icons/drive.png",       alt: "Replit",      position: "left-middle" },
//   { id: 3, src: "/icons/slack.png",      alt: "Magic UI",    position: "left-bottom" },
//   { id: 4, src: "/icons/gmail.png",     alt: "VSCodium",    position: "right-top" },
//   { id: 5, src: "/icons/docs.png",    alt: "MediaWiki",   position: "right-middle" },
//   { id: 6, src: "/icons/teams.png",   alt: "Google PaLM", position: "right-bottom" },
// ];

// export default function IntegrationsSection() {
//     return (
//         <section>
//             <div className="bg-black py-24 md:py-32">
//                 <div className="mx-auto max-w-5xl px-6">
//                     {/* Text + CTA */}
//                     <div className="mx-auto mt-12 max-w-xl space-y-6 text-center text-white">
//                         <h2 className="text-3xl font-bold md:text-4xl">Integrate with your favorite tools</h2>
//                         <p className="text-neutral-400">Connect seamlessly with popular platforms and services to enhance your workflow.</p>

//                     </div>

//                     <div className="relative mx-auto flex max-w-sm items-center justify-between">
//                         {/* LEFT column logos */}
//                         <div className="space-y-6">
//                           {logoItems.filter(i => i.position.startsWith('left')).map(i => (
//                             <IntegrationCard key={i.id} position={i.position as any}>
//                               <Image src={i.src} alt={i.alt} width={99} height={99} />
//                             </IntegrationCard>
//                           ))}
//                         </div>

//                         {/* Center icon card */}
//                         <div className="mx-auto my-2 flex w-fit justify-center gap-2">
//                           <div className="bg-neutral-900 relative z-20 rounded-2xl border border-neutral-700 p-1">
//                             <IntegrationCard
//                                 className="shadow-black-950/10 size-16 border-neutral-700 shadow-xl overflow-hidden rounded-xl "
//                                 isCenter={true}>
//                                 <Image src="/favicon.png" alt="Stratogrid Icon" width={100} height={100} unoptimized priority className="overflow-hidden rounded-xl" />
//                             </IntegrationCard>
//                           </div>
//                         </div>

//                         {/* RIGHT column logos */}
//                         <div className="space-y-6">
//                           {logoItems.filter(i => i.position.startsWith('right')).map(i => (
//                             <IntegrationCard key={i.id} position={i.position as any}>
//                               <Image src={i.src} alt={i.alt} width={99} height={99} />
//                             </IntegrationCard>
//                           ))}
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </section>
//     )
// }

// const IntegrationCard = ({ children, className, position, isCenter = false }: { children: React.ReactNode; className?: string; position?: 'left-top' | 'left-middle' | 'left-bottom' | 'right-top' | 'right-middle' | 'right-bottom'; isCenter?: boolean }) => {
//     return (
//         <div className={cn('relative flex size-12 items-center justify-center rounded-xl border border-neutral-700', className)}>
//             <div className={cn('relative z-20 m-auto overflow-hidden rounded-xl *:size-12', isCenter && '*:size-16')}>{children}</div>
//             {position && !isCenter && (
//                 <div
//                     className={cn(
//                         'absolute z-10 h-px bg-neutral-700',
//                         position === 'left-top' && 'left-full top-1/2 w-[130px] origin-left rotate-[25deg]',
//                         position === 'left-middle' && 'left-full top-1/2 w-[120px] origin-left',
//                         position === 'left-bottom' && 'left-full top-1/2 w-[130px] origin-left rotate-[-25deg]',
//                         position === 'right-top' && 'bg-neutral-700 right-full top-1/2 w-[130px] origin-right rotate-[-25deg]',
//                         position === 'right-middle' && 'bg-neutral-700 right-full top-1/2 w-[120px] origin-right',
//                         position === 'right-bottom' && 'bg-neutral-700 right-full top-1/2 w-[130px] origin-right rotate-[25deg]'
//                     )}
//                 />
//             )}
//         </div>
//     )
// }
