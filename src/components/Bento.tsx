"use client";

import Image from "next/image";
import { Highlighter } from "./ui/highlighter";

export default function Bento() {
  return (
    <section className="bg-black text-white py-20 px-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          What Makes Us {" "}
                              <Highlighter action="underline" iterations={4} color="#009966">
                                Different
                              </Highlighter>
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          Got questions? We got answers. Check out our frequently asked
          questions section to find valuable insights into our processes,
          pricing, and more. Transparency is at the core of our client
          interactions.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 max-w-3xl mx-auto px-4">
        
        {/* Box 1 */}
        <div className="relative bg-neutral-900 border border-neutral-700 rounded-lg overflow-hidden md:col-span-2 md:row-span-1 h-60 flex flex-col justify-end p-4">
          <Image
            src="/bento1.png"
            alt="Always Stay Updated"
            fill
            className="object-cover object-right h-full"
          />
          <div className="absolute inset-0 right-[5%] bg-gradient-to-l from-transparent to-neutral-900" />
          <div className="relative z-10">
            <h3 className="font-bold text-xl sm:text-lg">Organizational Alignment Mapping</h3>
            <p className="text-neutral-500 text-sm">
               Shows where divisions are in sync, and where they’re drifting.
            </p>
          </div>
        </div>

        {/* Box 2 */}
        <div className="relative bg-neutral-900 border border-neutral-700 rounded-lg overflow-hidden md:col-span-1 md:row-span-1 h-60 flex flex-col justify-end p-4">
          <Image
            src="/bento2.png"
            alt="Secure By Design"
            fill
            className="object-contain object-right sm:object-top pt-4 ml-12 sm:ml-0"
          />
          <div className="relative z-10">
            <h3 className="font-bold text-xl sm:text-lg">Compliance at Capture</h3>
            <p className="text-neutral-500 text-sm">
              No retroactive fixes needed.
            </p>
          </div>
        </div>

        {/* Box 3 */}
        <div className="relative bg-neutral-900 border border-neutral-700 rounded-lg overflow-hidden md:col-span-1 md:row-span-1 h-60 flex flex-col justify-end p-4">
          <Image
            src="/bento3.png"
            alt="Proactive Alerts"
            fill
            className="object-contain object-right p-8 sm:pt-0 px-8"
          />
          <div className="relative z-10">
            <h3 className="font-bold text-xl sm:text-lg">Self-retraining</h3>
            <p className="text-neutral-500 text-sm">
              Adapts to your evolving Data.
            </p>
          </div>
        </div>

        {/* Box 4 */}
        <div className="relative bg-neutral-900 border border-neutral-700 rounded-lg overflow-hidden md:col-span-2 md:row-span-1 h-60 flex flex-col justify-end p-4">
          <Image
            src="/bento4.png"
            alt="Seamless Integration"
            fill
            className="object-contain object-right ml-8 z-0"
          />
          <div className="relative z-20">
            <h3 className="font-bold text-xl sm:text-lg">Agentic AI Readiness</h3>
            <p className="text-neutral-500 text-sm">
              Unique scoring that recommends automation strategies.
            </p>
          </div>
          <div className="absolute inset-0 top-[50%] bg-gradient-to-b from-transparent to-neutral-900 z-10" />
        </div>

      </div>
    </section>
  );
}
