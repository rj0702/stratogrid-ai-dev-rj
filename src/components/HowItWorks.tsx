'use client';
import React from 'react'
import Image from 'next/image'
// import { Highlighter } from "@/components/ui/highlighter";
import BookDemoButton from './BookDemoButton';
import { motion } from 'framer-motion'; 

function HowItWorks() {
  return (
    <div className="w-full bg-black mx-auto flex flex-col justify-center items-center">
      <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="text-center max-w-4xl mx-auto my-8 px-8"
                >
                {/* <h3 className="text-neutral-500 text-md tracking-wider">About</h3> */}
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    How it <span className='text-emerald-500'>Works</span>
                </h2>
                <p className="text-neutral-400 text-lg">
                    From start to finish, we make sure every step is simple, transparent, and tailored to you. Our streamlined process ensures you get the results you want without the stress. Here’s a quick look at how it all happens:
                </p>
            </motion.div>
        {/* <div className="max-w-6xl mx-auto text-center mt-12 mb-2 flex flex-col items-center text-white px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  How it {" "}
                                      <Highlighter action="underline" iterations={4} color="#009966" textcolor="#00BC7D">
                                        Works
                                      </Highlighter>
                </h2>
                <p className="text-neutral-400 max-w-3xl mx-auto text-lg">
                  From start to finish, we make sure every step is simple, transparent, and tailored to you. 
    Our streamlined process ensures you get the results you want without the stress. Here’s a quick look at how it all happens:
                </p>
              </div> */}
      <div className="w-full max-w-[1200px]">
        <Image
          src="/Process3.png"
          alt="Hero visualization"
          width={1920}       // original image width
          height={2662}      // original image height
          className="w-full h-auto mb-8 px-4"
          priority
        />
      </div>
      <BookDemoButton />
    </div>
  )
}

export default HowItWorks
