"use client";

import { motion, useReducedMotion } from "motion/react";

const WAVE_PATHS = [
  "M -40 190 Q 120 110 280 175 T 600 155 T 840 185",
  "M -40 205 Q 130 125 290 190 T 610 170 T 840 200",
  "M -40 220 Q 140 140 300 205 T 620 185 T 840 215",
  "M -40 235 Q 150 155 310 220 T 630 200 T 840 230",
  "M -40 175 Q 110 95 270 160 T 590 140 T 840 170",
];

export function HeroBannerLoop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-[#080807] select-none">
      <svg
        className="h-full w-full fill-none"
        viewBox="0 0 800 320"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Atmospheric signal wave banner"
      >
        <defs>
          <radialGradient id="hero-wave-glow" cx="52%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#00698c" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#00698c" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080807" stopOpacity="0" />
          </radialGradient>
          <pattern
            id="hero-dot-matrix"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.8" fill="#ffffff" fillOpacity="0.08" />
          </pattern>
        </defs>

        <rect width="800" height="320" fill="#080807" />
        <rect width="800" height="320" fill="url(#hero-dot-matrix)" />
        <rect width="800" height="320" fill="url(#hero-wave-glow)" />

        {/* Flowing LiDAR / Harmonic Wave Ribbons */}
        {WAVE_PATHS.map((d, idx) => (
          <motion.path
            key={d}
            d={d}
            stroke={idx === 0 || idx === 4 ? "#0095c7" : "#00698c"}
            strokeWidth={idx === 0 ? "1.6" : "1"}
            strokeOpacity={0.65 - idx * 0.1}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, idx % 2 === 0 ? -8 : 8, 0],
                    opacity: [0.35, 0.75, 0.35],
                  }
            }
            transition={{
              duration: 5.5 + idx * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Subtle Traveling Signal Pulses */}
        {!shouldReduceMotion && (
          <>
            <motion.path
              d={WAVE_PATHS[0]}
              stroke="#7dd3fc"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="36 420"
              animate={{ strokeDashoffset: [456, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d={WAVE_PATHS[2]}
              stroke="#38bdf8"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="24 460"
              animate={{ strokeDashoffset: [0, 484] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}

        {/* Bottom Vignette for Clean Avatar Overlap */}
        <rect
          x="0"
          y="220"
          width="800"
          height="100"
          fill="url(#hero-wave-fade)"
        />
        <defs>
          <linearGradient id="hero-wave-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#080807" stopOpacity="0" />
            <stop offset="100%" stopColor="#080807" stopOpacity="0.85" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
