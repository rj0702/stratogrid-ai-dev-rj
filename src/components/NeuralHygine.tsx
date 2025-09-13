"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

/**
 * Neon "Neural Hygiene System" Illustration
 * - Fits exactly in h-52 (max-height 208px)
 * - Emerald neon lines, animated flow
 * - Central spine with top/bottom hex + two side hexes
 * - Hover => stronger glow
 */
export default function NeuralHygine() {
  const [hovered, setHovered] = useState(false);

  // stroke + glow intensity
  const stroke = hovered ? "#34d399" : "#27c195";
  const faint  = hovered ? "rgba(52, 211, 153, 0.18)" : "rgba(39,193,149,0.12)";
  const pulseDur = 2.2;

  // Little helper to make a hex polygon around (cx,cy)
  const hexPoints = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 })
      .map((_, i) => {
        const a = (Math.PI / 3) * i - Math.PI / 6; // flat-top hex
        return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
      })
      .join(" ");

  // Precompute labels positions (SVG viewBox is 0..100 by 0..100)
  const badges = useMemo(
    () => [
      { id: "top",    cx: 50, cy: 16, r: 8,  title: "NEURAL", subtitle: "HYGIENE SYSTEM" },
      { id: "left",   cx: 20, cy: 52, r: 8,  title: "LANGUAGE", subtitle: "DETECTION" },
      { id: "right",  cx: 80, cy: 52, r: 8,  title: "AUDIT &", subtitle: "PROVENANCE" },
      { id: "bottom", cx: 50, cy: 88, r: 8,  title: "POLICY", subtitle: "AUTO PRIVACY" },
    ],
    []
  );

  return (
    <div
      className="relative h-60 w-[90%] overflow-hidden rounded-xl bg-neutral-950"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="img"
      aria-label="Neural Hygiene System schematic"
    >
      {/* Soft vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.10),transparent_55%)]" />

      <svg
        className="absolute inset-0 h-full md:w-[70%] lg:w-full mx-auto"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* --- defs: gradients + glow filter --- */}
        <defs>
          <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          {/* soft outer glow */}
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* tiny bright core */}
          <filter id="brightCore" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.4" result="g1" />
            <feMerge>
              <feMergeNode in="g1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- BACKGRID / faint tech frame --- */}
        <g opacity="0.35" stroke={faint}>
          {/* left frame */}
          <path d="M12 10 L12 90" strokeWidth="0.4" />
          <path d="M14 18 L14 82" strokeWidth="0.3" />
          {/* right frame */}
          <path d="M88 10 L88 90" strokeWidth="0.4" />
          <path d="M86 18 L86 82" strokeWidth="0.3" />
          {/* a few horizontal braces */}
          <path d="M18 28 H32" strokeWidth="0.3" />
          <path d="M68 28 H82" strokeWidth="0.3" />
          <path d="M18 72 H32" strokeWidth="0.3" />
          <path d="M68 72 H82" strokeWidth="0.3" />
        </g>

        {/* --- CENTRAL TWIN SPINE (animated flow) --- */}
        {[
          { x: 46.5, dash: 140 },
          { x: 53.5, dash: 160 },
        ].map((l, i) => (
          <g key={i} filter="url(#softGlow)">
            <motion.line
              x1={l.x}
              y1="14"
              x2={l.x}
              y2="90"
              stroke="url(#emeraldGrad)"
              strokeWidth={i === 0 ? 1.6 : 1.2}
              strokeLinecap="round"
              strokeDasharray={l.dash}
              strokeDashoffset={l.dash}
              animate={{ strokeDashoffset: [l.dash, 0] }}
              transition={{
                duration: pulseDur + i * 0.2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            {/* bright inner core */}
            <line
              x1={l.x}
              y1="14"
              x2={l.x}
              y2="90"
              stroke={stroke}
              strokeOpacity="0.85"
              strokeWidth={i === 0 ? 0.6 : 0.5}
              strokeLinecap="round"
              filter="url(#brightCore)"
            />
          </g>
        ))}

        {/* --- SIDE RUNS (stepped neon paths) --- */}
        {[
  // left ladder (upper) → reversed to flow OUT (center → left)
  "M28 34 L38 34 L38 26 L46 26",
  // left ladder (lower) → flows IN (left → center)
  "M28 66 L38 66 L38 74 L46 74",
  // right ladder (upper) → reversed to flow OUT (center → right)
  "M72 34 L62 34 L62 26 L54 26",
  // right ladder (lower) → flows IN (right → center)
  "M72 66 L62 66 L62 74 L54 74",

].map((d, i) => {
  const dash = 60;
  // Reverse animation for OUT paths (so glow moves away from top badge)
  const reverse = i === 0 || i === 2;

  return (
    <g key={i} filter="url(#softGlow)">
      <motion.path
        d={d}
        fill="none"
        stroke="url(#emeraldGrad)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dash}
        strokeDashoffset={reverse ? 0 : dash}
        animate={{
          strokeDashoffset: reverse ? [0, dash] : [dash, 0],
        }}
        transition={{
          duration: 1.6,
          delay: 0.2 * i,
          repeat: Infinity,
          repeatDelay: 0.4,
          ease: "easeInOut",
        }}
      />
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
        filter="url(#brightCore)"
      />
    </g>
  );
})}

        {/* --- HEX BADGES --- */}
        {badges.map((b, idx) => {
          const outer = hexPoints(b.cx, b.cy, b.r + 2.2);
          const inner = hexPoints(b.cx, b.cy, b.r);

          return (
            <g key={b.id} className="pointer-events-none select-none">
              {/* outer glow ring */}
              <polygon
                points={outer}
                fill="none"
                stroke={faint}
                strokeWidth="0.8"
                filter="url(#softGlow)"
              />
              {/* animated outline */}
              <motion.polygon
                points={inner}
                fill="rgba(16,185,129,0.06)"
                stroke="url(#emeraldGrad)"
                strokeWidth="1.2"
                filter="url(#softGlow)"
                strokeDasharray="36"
                strokeDashoffset="36"
                animate={{ strokeDashoffset: [36, 0] }}
                transition={{
                  duration: 1.4,
                  delay: 0.1 * idx,
                  repeat: Infinity,
                  repeatDelay: 1.1,
                }}
              />
              {/* tiny core dot */}
              <circle cx={b.cx} cy={b.cy} r="0.6" fill={stroke} opacity="0.9" />

              {/* labels */}
              <text
                x={b.cx}
                y={b.cy - (idx === 0 ? 0.8 : 0.6)}
                textAnchor="middle"
                fontSize="6"
                fill="#e5e7eb"
                style={{ fontWeight: 700, letterSpacing: 0.6 }}
              >
                {b.title}
              </text>
              <text
                x={b.cx}
                y={b.cy + 3.4}
                textAnchor="middle"
                fontSize="3"
                fill="#9ca3af"
                style={{ fontWeight: 600, letterSpacing: 0.4 }}
              >
                {b.subtitle}
              </text>
            </g>
          );
        })}

        {/* --- tiny node dots around frame (techy garnish) --- */}
        {[
          [18, 32],
          [18, 68],
          [82, 32],
          [82, 68],
          [50, 6],
          [50, 96],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="0.7" fill={faint} />
        ))}
      </svg>
    </div>
  );
}
