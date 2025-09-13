import React from 'react'
import Image from 'next/image'
import { MorphingText } from "@/components/ui/morphing-text";
 
const texts = [
  "UMAP + PyTorch SOM",
  "Voronoi maps",
  "GPT labeling",
  "Agent Readiness Scoring",
];

function Brain() {
  return (
    <div className="relative flex justify-end">
      {/* Radial black vignette */}
      {/* <div className="absolute inset-0 z-10 pointer-events-none bg-radial from-transparent from-30% to-black"></div> */}
      <div className='absolute top-1 left-0 z-20 w-full'>
        <MorphingText texts={texts} />
      </div>
      <Image
        src="/Brain3.gif"
        alt="Step 4"
        width={2460}
        height={1170}
        unoptimized
        priority
        className="object-cover w-auto h-60"
      />
    </div>
  )
}

export default Brain