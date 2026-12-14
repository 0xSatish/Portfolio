"use client";

import { motion, useReducedMotion } from "motion/react";

export function HeroBannerLoop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-[#080807] select-none">
      <svg
        className="h-full w-full fill-none"
        viewBox="0 0 800 320"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Edge AI and Embedded Systems signal telemetry banner"
      >
        <defs>
          <radialGradient id="hero-banner-glow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#00698c" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#00698c" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#080807" stopOpacity="0" />
          </radialGradient>
          <pattern
            id="hero-pcb-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              stroke="#ffffff"
              strokeOpacity="0.04"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        {/* Base Grid & Ambient Glow */}
        <rect width="800" height="320" fill="#080807" />
        <rect width="800" height="320" fill="url(#hero-pcb-grid)" />
        <rect width="800" height="320" fill="url(#hero-banner-glow)" />

        {/* Left PCB Bus Traces */}
        <g stroke="#00698c" strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M 0 76 H 130 L 165 110 H 260" />
          <path d="M 0 112 H 105 L 140 146 H 260" />
          <path d="M 0 208 H 110 L 145 174 H 260" />
          <path d="M 0 244 H 135 L 170 210 H 260" />
        </g>

        {/* Right PCB Bus Traces */}
        <g stroke="#00698c" strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M 800 76 H 670 L 635 110 H 540" />
          <path d="M 800 112 H 695 L 660 146 H 540" />
          <path d="M 800 208 H 690 L 655 174 H 540" />
          <path d="M 800 244 H 665 L 630 210 H 540" />
        </g>

        {/* Animated Signal Packets on Traces */}
        {!shouldReduceMotion && (
          <g stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round">
            <motion.path
              d="M 0 76 H 130 L 165 110 H 260"
              strokeDasharray="18 260"
              animate={{ strokeDashoffset: [278, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 0 244 H 135 L 170 210 H 260"
              strokeDasharray="18 260"
              animate={{ strokeDashoffset: [278, 0] }}
              transition={{
                duration: 3.8,
                delay: 0.7,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <motion.path
              d="M 800 112 H 695 L 660 146 H 540"
              strokeDasharray="18 260"
              animate={{ strokeDashoffset: [278, 0] }}
              transition={{
                duration: 3.5,
                delay: 0.3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <motion.path
              d="M 800 208 H 690 L 655 174 H 540"
              strokeDasharray="18 260"
              animate={{ strokeDashoffset: [278, 0] }}
              transition={{
                duration: 4.1,
                delay: 1.1,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </g>
        )}

        {/* Central SoC / Edge AI Compute Die */}
        <g>
          <rect
            x="290"
            y="84"
            width="220"
            height="152"
            rx="12"
            fill="#0d0d0c"
            stroke="#292823"
            strokeWidth="1.5"
          />
          <rect
            x="304"
            y="98"
            width="192"
            height="124"
            rx="8"
            fill="#080807"
            stroke="#00698c"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Live Oscilloscope / Telemetry Waveform inside Die */}
          <motion.path
            d="M 318 164 L 340 164 L 350 132 L 362 192 L 374 146 L 386 174 L 398 164 L 416 164 L 426 126 L 438 196 L 450 144 L 462 172 L 474 164 L 482 164"
            stroke="#00698c"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={
              shouldReduceMotion
                ? {}
                : { opacity: [0.65, 1, 0.65], pathLength: [0.85, 1, 0.85] }
            }
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Die Header & Footer Micro-labels */}
          <text
            x="400"
            y="116"
            fill="#d7d7d7"
            fillOpacity="0.7"
            className="font-mono text-[9px] tracking-[0.26em]"
            textAnchor="middle"
          >
            EDGE AI // EMBEDDED LINUX
          </text>
          <text
            x="400"
            y="212"
            fill="#00698c"
            className="font-mono text-[8.5px] tracking-[0.2em]"
            textAnchor="middle"
          >
            CAN · UART · RTOS · V4L2 · ONNX
          </text>
        </g>

        {/* Corner Registration Ticks */}
        <g stroke="#d7d7d7" strokeOpacity="0.25" strokeWidth="1">
          <path d="M 20 32 V 20 H 32" />
          <path d="M 768 20 H 780 V 32" />
          <path d="M 20 288 V 300 H 32" />
          <path d="M 768 300 H 780 V 288" />
        </g>
      </svg>
    </div>
  );
}
