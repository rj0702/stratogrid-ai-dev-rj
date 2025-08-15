import React from 'react'
import Image from 'next/image'
import { Highlighter } from "@/components/ui/highlighter";
import BookDemoButton from './BookDemoButton';

function HowItWorks() {
  return (
    <div className="w-full bg-black mx-auto flex flex-col justify-center items-center">
        <div className="max-w-6xl mx-auto text-center mt-12 mb-2 flex flex-col items-center text-white px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  How it {" "}
                                      <Highlighter action="underline" iterations={4} color="#009966">
                                        Works
                                      </Highlighter>
                </h2>
                <p className="text-neutral-400 max-w-2xl mx-auto">
                  From start to finish, we make sure every step is simple, transparent, and tailored to you. 
    Our streamlined process ensures you get the results you want without the stress. Here’s a quick look at how it all happens:
                </p>
              </div>
      <div className="w-full max-w-[1200px]">
        <Image
          src="/Process.png"
          alt="Hero visualization"
          width={1920}       // original image width
          height={2662}      // original image height
          className="w-full h-auto"
          priority
        />
      </div>
      <BookDemoButton />
    </div>
  )
}

export default HowItWorks
