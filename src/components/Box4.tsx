// import React from 'react'
// import Image from 'next/image'

// function Box4() {
//   return (
//     <div className="relative flex justify-end">
//       {/* Radial black vignette */}
//       <div className="absolute inset-0 z-10 pointer-events-none bg-radial from-transparent from-30% to-black"></div>

//       <Image
//         src="/hero.png"
//         alt="Step 4"
//         width={2460}
//         height={1170}
//         className="object-cover w-auto h-60"
//       />
//     </div>
//   )
// }

// export default Box4

import React from "react";

function Box4() {
  return (
    <div className="relative h-full w-full flex items-center justify-center overflow-hidden rounded-xl">
      {/* Black vignette background */}
      <div className="absolute inset-0 rounded-xl bg-black">
        <div className="absolute inset-0 rounded-xl bg-radial from-black via-transparent to-black opacity-80" />
      </div>

      {/* Glassmorphic Dashboard Card */}
      <div className="relative z-10 w-full h-60 backdrop-blur-md shadow-lg p-2 flex flex-col">
        {/* Title */}
        {/* <div className="text-xs text-white font-semibold text-center mb-1">
          Get Amazing Results
        </div> */}

        {/* 2x2 Grid */}
        <div className="grid grid-cols-2 grid-rows-2 gap-2 flex-grow text-[10px] font-regular text-white">
          {/* Risk Hot-zones */}
          <div className="flex flex-col items-center justify-center rounded bg-gradient-to-br from-red-500/40 to-transparent border border-red-400/30">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
            <span className="mt-1 mx-1 text-center">Risk Hot-zones Detection</span>
          </div>

          {/* Emerging Silos */}
          <div className="flex flex-col items-center justify-center rounded bg-gradient-to-br from-yellow-500/40 to-transparent border border-yellow-400/30">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce delay-150" />
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce delay-300" />
            </div>
            <span className="mt-1 text-center">Emerging Silos Identification</span>
          </div>

          {/* AI Agents */}
          <div className="flex flex-col items-center justify-center rounded bg-gradient-to-br from-green-500/40 to-transparent border border-green-400/30">
            <div className="w-4 h-4 bg-green-400 rounded-full flex items-center justify-center text-[8px] font-bold">
              🤖
            </div>
            <span className="mt-1 mx-1 text-center">
              Recommends AI agents & remediation    
            </span>
          </div>

          {/* Theme Duplication */}
          <div className="flex flex-col items-center justify-center rounded bg-gradient-to-br from-blue-500/40 to-transparent border border-blue-400/30">
            <div className="relative">
              <div className="w-3 h-3 bg-blue-400 rounded-sm absolute top-0 left-0 opacity-70" />
              <div className="w-3 h-3 bg-blue-400 rounded-sm absolute top-1 left-1 opacity-70" />
            </div>
            <span className="mt-4 text-center">Theme duplication detection</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Box4;
