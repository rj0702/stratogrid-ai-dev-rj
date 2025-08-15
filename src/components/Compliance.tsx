'use client';
import React from "react";
import Image from "next/image";

export default function Compliance() {
  const clients = [
    { id: 1, name: "SEC", image: "/compliance/sec.png" },
    { id: 2, name: "FINRA", image: "/compliance/finra.png" },
    { id: 3, name: "GDPR", image: "/compliance/gdpr.png" },
    { id: 4, name: "SOX", image: "/compliance/sox.png" },
    { id: 5, name: "HIPAA", image: "/compliance/hipaa2.png" },
  ];

  const marqueeClients = [...clients, ...clients];

  return (
    <section className="relative w-full py-16 overflow-hidden bg-black">
      <div className="text-center mb-10 px-4">
        <p className="text-2xl text-neutral-400">
          — Regulatory Bodies We Align With —
        </p>
      </div>

      {/* Fade edges */}
      <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-black via-black/80 to-transparent z-10" />

      {/* Marquee */}
      <div className="overflow-hidden w-full">
        <div className="flex animate-marquee gap-16 sm:gap-40 items-end">
          {marqueeClients.map((client, index) => (
            <div
              key={client.id + "-" + index}
              className="min-w-[100px] flex flex-col items-center justify-end"
            >
              {/* Wrapper box with fixed W/H */}
              <div className="relative w-30 h-10 flex items-center justify-center">
                <Image
                  src={client.image}
                  alt={client.name}
                  fill
                  className="object-contain grayscale opacity-80 hover:opacity-100 transition-all duration-300"
                />
              </div>
              <p className="text-neutral-400 text-xs mt-1">{client.name}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 18s linear infinite;
        }
      `}</style>
    </section>
  );
}
