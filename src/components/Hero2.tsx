'use client'
import React from 'react'
import Image from 'next/image';
import BookDemoButton from './BookDemoButton';
import { motion } from 'framer-motion';
import { TextAnimate } from './ui/text-animate';
// import Arrow from '@/components/ui/arrows';

function Hero2() {
  return (
    <div className="w-full h-full bg-black overflow-hidden pb-12">
        <motion.div 
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 0.8, y: 0 }}
        transition={{ duration: 2, ease: 'easeOut', delay: 2.5 }}
        viewport={{ once: true, amount: 0.4 }}
        className="absolute inset-0 -left-[20%] top-[45%] hidden sm:block z-0">
        <Image
          src="/hero.png"
          alt="Hero visualization"
          fill
          className="object-cover"
          priority
        />
        <div className="z-0 absolute inset-0 bottom-[0%] bg-gradient-to-t from-black/10 to-black" />
        <div className="z-0 absolute inset-0 top-[55%] bg-gradient-to-b from-transparent to-black" />
      </motion.div>
      <div className="flex flex-col justify-center items-center mx-auto max-w-7xl gap-6 p-8">
        
        {/* Text */}
        <div id="heroText" className="max-w-4xl mx-auto text-center z-10">
            <TextAnimate animation="slideUp" by="word" as="h2" className="text-3xl md:text-4xl font-bold mb-4">
                Enterprise Neural Map — The Executive Copilot
            </TextAnimate>
            <TextAnimate animation="fadeIn" by="line" as="p" delay={0.3} className="text-neutral-400 max-w-2xl mx-auto mb-4">
                Got questions? We&apos;ve got answers. Check out our frequently asked
            questions section to find valuable insights into our processes,
            pricing, and more. Transparency is at the core of our client
            interactions.
            </TextAnimate>
          {/* <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Enterprise Neural Map — The Executive Copilot
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mb-4">
            Got questions? We&apos;ve got answers. Check out our frequently asked
            questions section to find valuable insights into our processes,
            pricing, and more. Transparency is at the core of our client
            interactions.
          </p> */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            viewport={{ once: true, amount: 0.4 }}
            >
                        <BookDemoButton />
            </motion.div>
        </div>

        {/* Steps */}
        <div id="stepsInteraction" className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-5xl z-10">
          
          {/* Step 1 */}
        <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col justify-end items-center w-full h-56 md:h-102 bg-neutral-900 rounded-lg overflow-hidden border-1 border-neutral-900"
            >
  {/* Hover area = folder box */}
  <div className="relative group w-60 px-4 h-[199px]">
    {/* Folder (always on top until hover promotes docs) */}
    <Image
      src="/hero/folder2.png"
      alt="Folder"
      width={278}
      height={199}
      quality={100}
      className="absolute inset-0 z-10 select-none md:w-[80%] lg:w-full mx-auto px-2"
      priority
    />

    {/* Doc 1 (center) */}
    <Image
      src="/hero/t1.png"
      alt="Doc 1"
      width={140}
      height={180}
      quality={100}
      className="
        pointer-events-none select-none shadow-xl
        absolute left-1/2 bottom-6 -translate-x-1/2
        opacity-0 scale-60 translate-y-3 z-0
        transition-all duration-500 ease-out will-change-transform
        group-hover:opacity-100 group-hover:scale-70 group-hover:-translate-y-[80px] group-hover:-translate-x-[110px] group-hover:-rotate-[12deg]
      "
      priority
    />

    {/* Doc 3 (fans to left) */}
    <Image
      src="/hero/t3.png"
      alt="Doc 3"
      width={140}
      height={180}
      quality={100}
      className="
        pointer-events-none select-none shadow-xl
        absolute left-1/2 bottom-6 -translate-x-1/2
        opacity-0 scale-60 translate-y-3 z-0
        transition-all duration-500 ease-out delay-200 will-change-transform
        group-hover:opacity-100 group-hover:scale-70 group-hover:-translate-y-[90px] group-hover:-translate-x-[64px] group-hover:rotate-[0deg]
      "
      priority
    />

    {/* Doc 2 (fans to right) */}
    <Image
      src="/hero/t2.png"
      alt="Doc 2"
      width={140}
      height={180}
      quality={100}
      className="
        pointer-events-none select-none shadow-xl
        absolute left-1/2 bottom-6 -translate-x-1/2
        opacity-0 scale-60 translate-y-3 z-0
        transition-all duration-500 ease-out delay-100 will-change-transform
        group-hover:opacity-100 group-hover:scale-70 group-hover:-translate-y-[80px] group-hover:-translate-x-[25px] group-hover:rotate-[12deg]
      "
      priority
    />
  </div>

  <div className="z-50 py-3 w-full bg-neutral-800 text-white text-center">
    1. Drop files into canvas
  </div>
        </motion.div>


          {/* Step 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.8 }}
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col justify-end items-center w-full h-56 md:h-102 bg-neutral-900 rounded-lg overflow-hidden border-1 border-neutral-900"
            >
            <div className="z-50 py-3 w-full bg-neutral-800 text-white text-center">
              2. Something cool
            </div>
          </motion.div>

          {/* Step 3 (Image stack) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 1.1 }}
            viewport={{ once: true, amount: 0.4 }} 
            className="flex flex-col justify-end items-center w-full h-56 md:h-102 bg-neutral-900 rounded-lg overflow-hidden border-1 border-neutral-900"
            >
            <div className="relative flex flex-col items-center justify-center w-full h-full">
              
              {/* Each image container */}
              <div className="absolute rotate-[0deg] -translate-y-12 -translate-x-0 hover:z-20 hover:scale-105 transition duration-300">
                <Image src="/hero/type3.png" alt="Hero visualization" width={158} height={198} quality={100} className="rounded-lg shadow-xl hover:shadow-2xl" priority />
              </div>
              <div className="absolute rotate-[0deg] -translate-y-3 -translate-x-8 hover:z-20 hover:scale-105 transition duration-300">
                <Image src="/hero/type2.png" alt="Hero visualization" width={158} height={198} quality={100} className="rounded-lg shadow-xl hover:shadow-2xl" priority />
              </div>
              <div className="absolute rotate-[-12deg] translate-y-10 -translate-x-5 hover:z-20 hover:scale-105 transition duration-300">
                <Image src="/hero/type4.png" alt="Hero visualization" width={158} height={198} quality={100} className="rounded-lg shadow-xl hover:shadow-2xl" priority />
              </div>
              <div className="absolute rotate-[10deg] -translate-y-4 translate-x-9 hover:z-20 hover:scale-105 transition duration-300">
                <Image src="/hero/type1.png" alt="Hero visualization" width={158} height={198} quality={100} className="rounded-lg shadow-xl hover:shadow-2xl" priority />
              </div>

            </div>

            <div className="z-50 py-3 w-full bg-neutral-800 text-white text-center">
              3. Get amazing results
            </div>
          </motion.div>
          {/* Arrows */}
          {/* <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 1.1 }}
            viewport={{ once: true, amount: 0.4 }} 
            >
                        <Arrow className="hidden md:block top-115 left-[36%]" />
            </motion.div>

            <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 1.1 }}
            viewport={{ once: true, amount: 0.4 }} 
            >
                        <Arrow className="hidden md:block top-115 left-[59.5%]" />
            </motion.div> */}
        </div>
      </div>
    </div>
  )
}

export default Hero2
