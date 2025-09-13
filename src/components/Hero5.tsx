"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { Highlighter } from './ui/highlighter'
import { TextAnimate } from './ui/text-animate'
import BookDemoButton from './BookDemoButton'
import Image from 'next/image'

function Hero5() {
  return (
    <div className=' w-full min-h-screen bg-black flex justify-center items-start'>
        <div className=' font-sans mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-[35%_65%]'>
            <div className=''>
                <div className='flex flex-col justify-start items-start py-12 w-full '>
                    <div className='flex flex-col justify-start leading-6'>
                        <motion.h1
                            initial={{ opacity: 0, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                            duration: 0.8,
                            ease: "easeOut"
                            }}
                            className="text-3xl md:text-4xl font-bold leading-12"
                        >
                            Uncover <Highlighter action="underline" color="#009966" textcolor='#00BC7D'>Hidden</Highlighter> Risks.
                            
                        </motion.h1>
                        <motion.h1
                            initial={{ opacity: 0, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                            duration: 0.8,
                            ease: "easeOut"
                            }}
                            className="text-3xl md:text-4xl font-bold leading-12"
                        >
                            <Highlighter action="underline" color="#009966" textcolor='#00BC7D'>Optimize</Highlighter> Performance.
                            
                        </motion.h1>
                        <motion.h1
                            initial={{ opacity: 0, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                            duration: 0.8,
                            ease: "easeOut"
                            }}
                            className="text-3xl md:text-4xl font-bold leading-12"
                        >
                            Drive Strategic <Highlighter action="underline" color="#009966" textcolor='#00BC7D'>Clarity</Highlighter>.
                            
                        </motion.h1>
                    </div>
                    <div>
                        <TextAnimate
                            animation="fadeIn"
                            by="line"
                            as="p"
                            delay={0.3}
                            className="text-sm text-neutral-400 max-w-md mx-auto my-6"
                            >
                            Identify critical risks, detect performance gaps, eliminate blind spots, and accelerate operational excellence — with Stratogrid, all in one AI-powered platform.
                        </TextAnimate>
                    </div>
                    <BookDemoButton/>
                </div>
            </div>
            <div className='z-0 border-red-500'>
                <div className='flex justify-start items-start'>
                    <Image
                        src="/grid-full2.png"
                        alt="Step 4"
                        width={2460}
                        height={1170}
                        priority
                        className="object-cover w-full h-auto"
                    />
                </div>
                
            </div>
        </div>
    </div>
  )
}

export default Hero5