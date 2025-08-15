"use client";
import React from "react";
import { Highlighter } from "./ui/highlighter";
import {motion} from "framer-motion";

// interface LeaderVideoSectionProps {
//   title: string;
//   subtitle: string;
//   videoUrl: string; // Full YouTube embed link (e.g. https://www.youtube.com/embed/xxxx)
// }

// export default function LeaderVideoSection({ title, subtitle, videoUrl }: LeaderVideoSectionProps) {
export default function LeaderVideoSection(){
  return (
    <section className="w-full bg-black text-white py-16 px-6 flex flex-col items-center">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-full bg-black text-white flex flex-col items-center">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Hear it from the {" "}
                    <Highlighter action="underline" iterations={4} color="#009966">
                      Leader
                    </Highlighter> Himself</h2>

      {/* Subtitle */}
      {/* <p className="text-neutral-400 max-w-2xl text-center mb-10">Our CEO, Mr. Balaji Sivakumar shares the idea and working along with the mission, vision, and the exciting journey ahead.</p> */}

      {/* Video Container */}
      <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-lg">
        <iframe
          src="https://www.youtube.com/embed/d-VKYF4Zow0?si=nRdyJ3QyYayB1jPr"
          title="Leader Message"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-2 border-neutral-800 rounded-2xl overflow-hidden"
        />
      </div>
    </motion.div>
    </section>
  );
}
