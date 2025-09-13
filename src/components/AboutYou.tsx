// "use client";
// import React from "react";
// import { Highlighter } from "./ui/highlighter";
// import {motion} from "framer-motion";

// // interface LeaderVideoSectionProps {
// //   title: string;
// //   subtitle: string;
// //   videoUrl: string; // Full YouTube embed link (e.g. https://www.youtube.com/embed/xxxx)
// // }

// // export default function LeaderVideoSection({ title, subtitle, videoUrl }: LeaderVideoSectionProps) {
// export default function LeaderVideoSection(){
//   return (
//     <section className="w-full bg-black text-white py-16 px-6 flex flex-col items-center">
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6, ease: "easeOut" }}
//       viewport={{ once: true }}
//       className="w-full bg-black text-white flex flex-col items-center">
//       {/* Title */}
//       <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Hear it from the {" "}
//                     <Highlighter action="underline" iterations={4} color="#009966">
//                       Leader
//                     </Highlighter> Himself</h2>

//       {/* Subtitle */}
//       {/* <p className="text-neutral-400 max-w-2xl text-center mb-10">Our CEO, Mr. Balaji Sivakumar shares the idea and working along with the mission, vision, and the exciting journey ahead.</p> */}

//       {/* Video Container */}
//       <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-lg">
//         <iframe
//           src="https://www.youtube.com/embed/d-VKYF4Zow0?si=nRdyJ3QyYayB1jPr"
//           title="Leader Message"
//           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//           allowFullScreen
//           className="w-full h-full border-2 border-neutral-800 rounded-2xl overflow-hidden"
//         />
//       </div>
//     </motion.div>
//     </section>
//   );
// }

"use client";
import React from "react";
// import { Highlighter } from "./ui/highlighter";
import { motion } from "framer-motion";

export default function LeaderVideoSection() {
  return (
    <section className="relative w-full bg-black text-white py-24 px-6 flex flex-col items-center overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 flex justify-center">
        <div className="w-[800px] h-[800px] bg-emerald-500/20 rounded-full blur-3xl opacity-20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 flex flex-col items-center w-full"
      >
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          Hear it from the{" "}
          {/* <Highlighter action="underline" iterations={4} color="#009966">
            Leader
          </Highlighter>{" "} */}
          <span className="text-emerald-400"> Leader </span>
          Himself
        </h2>

        {/* Subtitle */}
        {/* <p className="text-neutral-400 max-w-2xl text-center mb-12">
          Our CEO, <span className="text-white font-medium">Balaji Sivakumar</span>, 
          shares the mission, vision, and exciting journey ahead.
        </p> */}

        {/* Video Container */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-neutral-800 hover:border-emerald-500/40 shadow-xl"
        >
          {/* <iframe
            src="https://www.youtube.com/embed/sJGVcb5fn2c?si=eQsnwgRFeCN2yEJ5&amp;controls=0"
            title="Leader Message"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          /> */}
        </motion.div>

        {/* CTA below video */}
        <a
          href="https://www.youtube.com/watch?v=d-VKYF4Zow0"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors"
        >
          → Watch directly on YouTube
        </a>
      </motion.div>
    </section>
  );
}
