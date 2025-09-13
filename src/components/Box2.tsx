"use client";
import { motion } from "framer-motion";
import { Shield, Lock } from "lucide-react";
import { useState } from "react";

export default function BoxTwo() {
  const [hovered, setHovered] = useState(false);

  // Left pill positions (y-values in SVG coords)
  const leftPills = [25, 40, 60, 75];
  // Right pill positions
  const rightPills = [25, 40, 60, 75];

  // Shield center (SVG coords)
  const shieldX = 50;
  const shieldY = 50;

  return (
    <div
      className="relative flex flex-col items-center justify-center h-52 w-full bg-neutral-950 overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Incoming messy blobs (left side) */}
      <div className="absolute z-10 left-2 flex flex-col gap-3">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="w-6 h-6 rounded-full"
            style={{
              background: `linear-gradient(to bottom, hsl(${60 * i}, 80%, 55%), hsl(${
                60 * i + 30
              }, 80%, 40%))`,
            }}
            initial={{ x: -15, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
          />
        ))}
      </div>

      {/* Clean outgoing signals (right side) */}
      <div className="absolute z-10 right-2 flex flex-col gap-3">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="w-6 h-6 rounded-full bg-emerald-400"
            initial={{ x: 15, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
          />
        ))}
      </div>

      {/* Flowing curved paths */}
      <svg
        className="absolute w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Incoming paths (left → shield) */}
        {leftPills.map((y, i) => (
          <motion.path
            key={`in-${i}`}
            d={`M 0 ${y} Q 25 ${y}, ${shieldX} ${shieldY}`}
            fill="none"
            stroke={hovered ? "#34d399" : "#666"}
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray="150"
            strokeDashoffset="150"
            animate={{ strokeDashoffset: [150, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i ,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Outgoing paths (shield → right) */}
        {rightPills.map((y, i) => (
          <motion.path
            key={`out-${i}`}
            d={`M ${shieldX} ${shieldY} Q 75 ${y}, 100 ${y}`}
            fill="none"
            stroke={hovered ? "#34d399" : "#666"}
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray="150"
            strokeDashoffset="150"
            animate={{ strokeDashoffset: [150, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.5 ,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
      
      <span className="text-xs mb-24 z-10 text-neutral-800">Hover on Me!</span>
      {/* Shield + lock overlay */}
      <motion.div
        className="absolute z-10 flex items-center justify-center rounded-full p-2 bg-neutral-900 border-2 border-neutral-700"
        animate={{ scale: hovered ? [1, 1.1, 1] : 1 }}
        transition={{ duration: 1.2, repeat: hovered ? Infinity : 0 }}
      >
        <Shield
          size={50}
          className={`${
            hovered ? "text-emerald-400" : "text-neutral-600"
          } transition-colors duration-300`}
        />
        <motion.div
          className="absolute"
          animate={{ scale: hovered ? [1, 1.2, 1] : 1 }}
          transition={{ duration: 1.5, repeat: hovered ? Infinity : 0 }}
        >
          <Lock
            size={18}
            className={`${
              hovered ? "text-emerald-300" : "text-neutral-500"
            } transition-colors duration-300`}
          />
        </motion.div>
      </motion.div>

      {/* Tooltip */}
      {hovered && (
        <motion.div
          className="absolute bottom-2 px-2 py-1 bg-neutral-800 border border-neutral-700 rounded-md text-xs text-emerald-400 shadow-lg"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          All PII scrubbed. Unified schema applied.
        </motion.div>
      )}
    </div>
  );
}
