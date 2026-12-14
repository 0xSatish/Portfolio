"use client";

import { motion, useReducedMotion } from "motion/react";

const SLUG_TO_INDEX: Record<string, number> = {
  "vehicle-health-monitor": 0,
  "polymarket-ai-trading-agent": 1,
  "smart-assistive-stick": 2,
  "hate-speech-detection": 3,
  "environment-safety-alert-system": 4,
  "multi-elevator-scheduling-system": 5,
  "pharos-pay": 6,
  "pharos-market": 7,
  "base-pulse": 8,
  "arduino-traffic-light-system": 9,
  "empathy-engine": 10,
  "pitch-visualizer": 11,
  "scaled-dot-product-attention": 12,
  "autoapply-ai": 13,
  copyterm: 14,
  "the-world-files": 15,
  "universal-uart-bridge": 16,
  edgecad: 17,
};

export function ProjectLoopSvg({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const index = SLUG_TO_INDEX[slug] ?? 0;

  return (
    <div
      className={`relative flex size-full items-center justify-center overflow-hidden bg-[#080807] p-3 select-none ${className}`}
    >
      {renderDiagram(index, !!shouldReduceMotion)}
    </div>
  );
}

function renderDiagram(index: number, shouldReduceMotion: boolean) {
  switch (index) {
    case 0:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <line
            x1="20"
            y1="10"
            x2="20"
            y2="150"
            strokeDasharray="1,4"
            stroke="#d7d7d7"
            strokeOpacity="0.08"
          />
          <line
            x1="40"
            y1="10"
            x2="40"
            y2="150"
            strokeDasharray="1,4"
            stroke="#d7d7d7"
            strokeOpacity="0.08"
          />
          <line
            x1="60"
            y1="10"
            x2="60"
            y2="150"
            strokeDasharray="1,4"
            stroke="#d7d7d7"
            strokeOpacity="0.08"
          />
          <line
            x1="80"
            y1="10"
            x2="80"
            y2="150"
            strokeDasharray="1,4"
            stroke="#d7d7d7"
            strokeOpacity="0.08"
          />
          <line
            x1="100"
            y1="10"
            x2="100"
            y2="150"
            strokeDasharray="1,4"
            stroke="#d7d7d7"
            strokeOpacity="0.08"
          />
          <line
            x1="120"
            y1="10"
            x2="120"
            y2="150"
            strokeDasharray="1,4"
            stroke="#d7d7d7"
            strokeOpacity="0.08"
          />
          <line
            x1="140"
            y1="10"
            x2="140"
            y2="150"
            strokeDasharray="1,4"
            stroke="#d7d7d7"
            strokeOpacity="0.08"
          />

          <path
            d="M 62 22 Q 80 16 98 22 Q 102 26 102 34 L 102 46 Q 104 50 104 58 L 102 110 Q 104 116 102 124 L 102 134 Q 98 139 80 139 Q 62 139 58 134 L 58 124 Q 56 116 58 110 L 58 58 Q 56 50 58 46 L 58 34 Q 58 26 62 22 Z"
            stroke="#d7d7d7"
            strokeWidth="1.2"
            strokeOpacity="0.35"
            fill="rgba(41, 40, 35, 0.2)"
          />
          <path
            d="M 64 48 Q 80 43 96 48 Q 93 56 80 56 Q 67 56 64 48 Z"
            stroke="#d7d7d7"
            strokeWidth="0.8"
            strokeOpacity="0.2"
          />
          <rect
            x="53"
            y="30"
            width="5"
            height="14"
            rx="1.5"
            stroke="#d7d7d7"
            strokeWidth="0.8"
            strokeOpacity="0.25"
            fill="#292823"
          />
          <rect
            x="102"
            y="30"
            width="5"
            height="14"
            rx="1.5"
            stroke="#d7d7d7"
            strokeWidth="0.8"
            strokeOpacity="0.25"
            fill="#292823"
          />
          <rect
            x="53"
            y="110"
            width="5"
            height="14"
            rx="1.5"
            stroke="#d7d7d7"
            strokeWidth="0.8"
            strokeOpacity="0.25"
            fill="#292823"
          />
          <rect
            x="102"
            y="110"
            width="5"
            height="14"
            rx="1.5"
            stroke="#d7d7d7"
            strokeWidth="0.8"
            strokeOpacity="0.25"
            fill="#292823"
          />

          <line
            x1="78"
            y1="26"
            x2="78"
            y2="128"
            stroke="#00698c"
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />
          <line
            x1="82"
            y1="26"
            x2="82"
            y2="128"
            stroke="#00698c"
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />
          <motion.line
            x1="78"
            y1="26"
            x2="78"
            y2="128"
            stroke="#00698c"
            strokeWidth="1"
            strokeDasharray="6, 12"
            animate={
              shouldReduceMotion ? {} : { strokeDashoffset: [0, -18] }
            }
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.line
            x1="82"
            y1="26"
            x2="82"
            y2="128"
            stroke="#00698c"
            strokeWidth="1"
            strokeDasharray="6, 12"
            animate={shouldReduceMotion ? {} : { strokeDashoffset: [0, 18] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />

          <line
            x1="60"
            y1="46"
            x2="78"
            y2="46"
            stroke="#00698c"
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />
          <line
            x1="100"
            y1="46"
            x2="82"
            y2="46"
            stroke="#00698c"
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />
          <line
            x1="60"
            y1="106"
            x2="78"
            y2="106"
            stroke="#00698c"
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />
          <line
            x1="100"
            y1="106"
            x2="82"
            y2="106"
            stroke="#00698c"
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />

          {!shouldReduceMotion && (
            <>
              <circle r="1" fill="#00698c">
                <animateMotion
                  dur="2.5s"
                  repeatCount="indefinite"
                  path="M 80 30 L 78 30 L 78 76 L 80 76"
                />
              </circle>
              <circle r="1" fill="#d7d7d7">
                <animateMotion
                  dur="3s"
                  repeatCount="indefinite"
                  path="M 60 46 L 78 46 L 78 106 L 60 106"
                />
              </circle>
              <circle r="1" fill="#00698c">
                <animateMotion
                  dur="2.2s"
                  repeatCount="indefinite"
                  path="M 100 106 L 82 106 L 82 46 L 100 46"
                />
              </circle>
              <circle r="1" fill="#d7d7d7">
                <animateMotion
                  dur="3.5s"
                  repeatCount="indefinite"
                  path="M 80 76 L 82 76 L 82 30 L 80 30"
                />
              </circle>
            </>
          )}

          <circle
            cx="80"
            cy="30"
            r="4.5"
            fill="#080807"
            stroke="#00698c"
            strokeWidth="1"
          />
          <circle cx="80" cy="30" r="1.5" fill="#00698c" />
          <motion.circle
            cx="80"
            cy="30"
            r="7.5"
            stroke="#00698c"
            strokeWidth="0.5"
            strokeDasharray="2,2"
            animate={shouldReduceMotion ? {} : { rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "80px 30px" }}
          />

          <circle
            cx="60"
            cy="46"
            r="4"
            fill="#080807"
            stroke="#d7d7d7"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          <circle cx="60" cy="46" r="1.2" fill="#d7d7d7" fillOpacity="0.6" />
          <motion.circle
            cx="60"
            cy="46"
            r="6.5"
            stroke="#d7d7d7"
            strokeWidth="0.4"
            strokeDasharray="2,2"
            strokeOpacity="0.5"
            animate={shouldReduceMotion ? {} : { rotate: -360 }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "60px 46px" }}
          />

          <circle
            cx="100"
            cy="46"
            r="4"
            fill="#080807"
            stroke="#d7d7d7"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          <circle cx="100" cy="46" r="1.2" fill="#d7d7d7" fillOpacity="0.6" />
          <motion.circle
            cx="100"
            cy="46"
            r="6.5"
            stroke="#d7d7d7"
            strokeWidth="0.4"
            strokeDasharray="2,2"
            strokeOpacity="0.5"
            animate={shouldReduceMotion ? {} : { rotate: 360 }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "100px 46px" }}
          />

          <circle
            cx="80"
            cy="76"
            r="4.5"
            fill="#080807"
            stroke="#00698c"
            strokeWidth="1"
          />
          <circle cx="80" cy="76" r="1.5" fill="#00698c" />
          <motion.circle
            cx="80"
            cy="76"
            r="7.5"
            stroke="#00698c"
            strokeWidth="0.5"
            strokeDasharray="2,2"
            animate={shouldReduceMotion ? {} : { rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "80px 76px" }}
          />

          <circle
            cx="60"
            cy="106"
            r="4"
            fill="#080807"
            stroke="#d7d7d7"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          <circle cx="60" cy="106" r="1.2" fill="#d7d7d7" fillOpacity="0.6" />
          <motion.circle
            cx="60"
            cy="106"
            r="6.5"
            stroke="#d7d7d7"
            strokeWidth="0.4"
            strokeDasharray="2,2"
            strokeOpacity="0.5"
            animate={shouldReduceMotion ? {} : { rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "60px 106px" }}
          />

          <circle
            cx="100"
            cy="106"
            r="4"
            fill="#080807"
            stroke="#d7d7d7"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          <circle cx="100" cy="106" r="1.2" fill="#d7d7d7" fillOpacity="0.6" />
          <motion.circle
            cx="100"
            cy="106"
            r="6.5"
            stroke="#d7d7d7"
            strokeWidth="0.4"
            strokeDasharray="2,2"
            strokeOpacity="0.5"
            animate={shouldReduceMotion ? {} : { rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "100px 106px" }}
          />

          <text
            x="80"
            y="19"
            fill="#d7d7d7"
            className="font-mono text-[4.5px] font-bold"
            textAnchor="middle"
          >
            ENG ECU
          </text>
          <text
            x="49"
            y="48"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            ABS
          </text>
          <text
            x="111"
            y="48"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            BRK
          </text>
          <text
            x="80"
            y="66"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            SRS
          </text>
          <text
            x="49"
            y="108"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            FUEL
          </text>
          <text
            x="111"
            y="108"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            BMS
          </text>

          <g>
            <motion.text
              x="80"
              y="152"
              fill="#00698c"
              className="font-mono text-[5.2px] font-bold tracking-wider"
              textAnchor="middle"
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: [0, 1, 1, 0, 0, 0, 0] }
              }
              transition={{
                duration: 9,
                repeat: Infinity,
                times: [0, 0.05, 0.28, 0.33, 0.34, 0.95, 1],
                ease: "easeInOut",
              }}
            >
              6 ECU NETWORK
            </motion.text>
            <motion.text
              x="80"
              y="152"
              fill="#d7d7d7"
              className="font-mono text-[5.2px] font-bold tracking-wider"
              textAnchor="middle"
              animate={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: [0, 0, 0, 1, 1, 0, 0] }
              }
              transition={{
                duration: 9,
                repeat: Infinity,
                times: [0, 0.33, 0.38, 0.61, 0.66, 0.67, 1],
                ease: "easeInOut",
              }}
            >
              REAL-TIME DIAGNOSTICS
            </motion.text>
            <motion.text
              x="80"
              y="152"
              fill="#00698c"
              className="font-mono text-[5.2px] font-bold tracking-wider"
              textAnchor="middle"
              animate={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: [0, 0, 0, 0, 0, 1, 1] }
              }
              transition={{
                duration: 9,
                repeat: Infinity,
                times: [0, 0.66, 0.71, 0.94, 0.99, 1],
                ease: "easeInOut",
              }}
            >
              CAN BUS TELEMETRY
            </motion.text>
          </g>
        </svg>
      );
    case 1:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <path
            d="M 20 80 Q 50 20 80 80 T 140 80"
            stroke="#292823"
            strokeWidth="2"
          />
          <motion.path
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            d="M 20 80 Q 50 50 80 90 T 140 60"
            stroke="#00698c"
            strokeWidth="1.5"
          />
          <line x1="20" y1="20" x2="20" y2="140" strokeDasharray="2,2" />
          <line x1="50" y1="20" x2="50" y2="140" strokeDasharray="2,2" />
          <line x1="80" y1="20" x2="80" y2="140" strokeDasharray="2,2" />
          <line x1="110" y1="20" x2="110" y2="140" strokeDasharray="2,2" />
          <line x1="140" y1="20" x2="140" y2="140" strokeDasharray="2,2" />
          <line x1="20" y1="80" x2="140" y2="80" strokeDasharray="2,2" />

          <circle cx="80" cy="90" r="3.5" fill="#00698c" />
          <text
            x="80"
            y="112"
            fill="#d7d7d7"
            className="font-mono text-[5.5px] font-semibold"
            textAnchor="middle"
          >
            BINANCE WEBSOCKET FEED
          </text>
          <text
            x="80"
            y="122"
            fill="#00698c"
            className="font-mono text-[5px] tracking-wider uppercase"
            textAnchor="middle"
          >
            AUC prediction: 0.9501
          </text>
        </svg>
      );
    case 2:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <circle cx="80" cy="80" r="45" stroke="#292823" strokeWidth="5" />
          <motion.circle
            cx="80"
            cy="80"
            r="45"
            stroke="#00698c"
            strokeWidth="5"
            strokeDasharray="160 280"
            initial={shouldReduceMotion ? { rotate: 0 } : { rotate: -45 }}
            animate={shouldReduceMotion ? { rotate: 0 } : { rotate: 315 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "80px 80px" }}
          />
          <circle cx="80" cy="80" r="28" stroke="rgba(215,215,215,0.08)" />
          <line x1="80" y1="20" x2="80" y2="140" strokeDasharray="2,3" />
          <line x1="20" y1="80" x2="140" y2="80" strokeDasharray="2,3" />

          <text
            x="80"
            y="76"
            fill="#d7d7d7"
            className="font-mono text-[7px] font-semibold"
            textAnchor="middle"
          >
            ARDUINO SIGNAL
          </text>
          <text
            x="80"
            y="90"
            fill="#00698c"
            className="font-mono text-[6px] tracking-wider"
            textAnchor="middle"
          >
            TELEMETRY LOOP ACTIVE
          </text>
        </svg>
      );
    case 3:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="15"
            y="45"
            width="35"
            height="25"
            rx="3"
            stroke="#292823"
          />
          <rect
            x="62"
            y="45"
            width="36"
            height="25"
            rx="3"
            stroke="#00698c"
          />
          <rect
            x="110"
            y="45"
            width="35"
            height="25"
            rx="3"
            stroke="#292823"
          />

          <motion.path
            initial={
              shouldReduceMotion
                ? { strokeDashoffset: 0 }
                : { strokeDashoffset: 20 }
            }
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            strokeDasharray="4,4"
            d="M 50 57.5 L 62 57.5 M 98 57.5 L 110 57.5"
            stroke="#d7d7d7"
            strokeWidth="1"
          />

          <text
            x="32"
            y="60"
            fill="#d7d7d7"
            className="font-mono text-[4.5px]"
            textAnchor="middle"
          >
            INPUT DOM
          </text>
          <text
            x="80"
            y="60"
            fill="#00698c"
            className="font-mono text-[4.5px] font-semibold"
            textAnchor="middle"
          >
            FASTAPI
          </text>
          <text
            x="127"
            y="60"
            fill="#d7d7d7"
            className="font-mono text-[4.5px]"
            textAnchor="middle"
          >
            LABEL MASK
          </text>

          <path d="M 80 70 L 80 110" stroke="#00698c" strokeWidth="1.5" />
          <circle cx="80" cy="110" r="3.5" fill="#00698c" />
          <text
            x="80"
            y="125"
            fill="#d7d7d7"
            className="font-mono text-[5px]"
            textAnchor="middle"
          >
            INLINE DOM CLASSIFIER ACTIVE
          </text>
        </svg>
      );
    case 4:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="15"
            y="25"
            width="40"
            height="20"
            rx="2"
            stroke="#292823"
          />
          <rect
            x="15"
            y="55"
            width="40"
            height="20"
            rx="2"
            stroke="#292823"
          />
          <rect
            x="15"
            y="85"
            width="40"
            height="20"
            rx="2"
            stroke="#292823"
          />

          <rect
            x="100"
            y="50"
            width="45"
            height="30"
            rx="3"
            stroke="#00698c"
          />

          <path
            d="M 55 35 L 75 35 L 75 58 L 100 58"
            stroke="#292823"
            strokeWidth="1"
          />
          <motion.path
            d="M 55 65 L 100 65"
            stroke="#00698c"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            animate={shouldReduceMotion ? {} : { strokeDashoffset: [16, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          />
          <path
            d="M 55 95 L 75 95 L 75 72 L 100 72"
            stroke="#292823"
            strokeWidth="1"
          />

          <text
            x="35"
            y="37"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            MQ2 GAS
          </text>
          <text
            x="35"
            y="67"
            fill="#00698c"
            className="font-mono text-[4px] font-semibold"
            textAnchor="middle"
          >
            FLAME (ISR)
          </text>
          <text
            x="35"
            y="97"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            DHT22 TEMP
          </text>

          <text
            x="122.5"
            y="63"
            fill="#d7d7d7"
            className="font-mono text-[4px] font-semibold"
            textAnchor="middle"
          >
            PRIORITY ISR
          </text>
          <text
            x="122.5"
            y="71"
            fill="#00698c"
            className="font-mono text-[3.5px]"
            textAnchor="middle"
          >
            FIRE &gt; GAS &gt; TEMP
          </text>
        </svg>
      );
    case 5:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <line
            x1="40"
            y1="20"
            x2="40"
            y2="122"
            stroke="#292823"
            strokeWidth="2"
          />
          <line
            x1="80"
            y1="20"
            x2="80"
            y2="122"
            stroke="#292823"
            strokeWidth="2"
          />
          <line
            x1="120"
            y1="20"
            x2="120"
            y2="122"
            stroke="#292823"
            strokeWidth="2"
          />

          <motion.rect
            initial={{ y: 30 }}
            animate={shouldReduceMotion ? { y: 30 } : { y: [30, 90, 30] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            x="33"
            width="14"
            height="18"
            rx="1"
            fill="#292823"
            stroke="#d7d7d7"
            strokeWidth="1"
          />
          <motion.rect
            initial={{ y: 80 }}
            animate={shouldReduceMotion ? { y: 80 } : { y: [80, 25, 80] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            x="73"
            width="14"
            height="18"
            rx="1"
            fill="#292823"
            stroke="#00698c"
            strokeWidth="1"
          />
          <motion.rect
            initial={{ y: 95 }}
            animate={shouldReduceMotion ? { y: 95 } : { y: [95, 35, 95] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            x="113"
            width="14"
            height="18"
            rx="1"
            fill="#292823"
            stroke="#d7d7d7"
            strokeWidth="1"
          />

          <text
            x="80"
            y="136"
            fill="#d7d7d7"
            className="font-mono text-[5px] font-semibold"
            textAnchor="middle"
          >
            DISPATCH ROUTING
          </text>
          <text
            x="80"
            y="145"
            fill="#00698c"
            className="font-mono text-[4.5px] tracking-wider uppercase"
            textAnchor="middle"
          >
            ANSI C STATE MACHINE
          </text>
        </svg>
      );
    case 6:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <circle cx="80" cy="48" r="16" stroke="#00698c" strokeWidth="1.5" />
          <text
            x="80"
            y="50"
            fill="#00698c"
            className="font-mono text-[4.5px] font-semibold"
            textAnchor="middle"
          >
            PHAROSPAY
          </text>

          <path
            d="M 80 64 L 80 90 M 80 90 L 40 115 M 80 90 L 120 115"
            stroke="#292823"
            strokeWidth="1.5"
          />
          <motion.circle
            initial={{ cy: 64 }}
            animate={shouldReduceMotion ? { cy: 64 } : { cy: 90 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeIn" }}
            cx="80"
            r="3.5"
            fill="#00698c"
          />

          <circle cx="40" cy="120" r="7" stroke="#292823" />
          <circle cx="120" cy="120" r="7" stroke="#292823" />

          <text
            x="40"
            y="136"
            fill="#d7d7d7"
            className="font-mono text-[4.5px]"
            textAnchor="middle"
          >
            MERCHANT 01
          </text>
          <text
            x="120"
            y="136"
            fill="#d7d7d7"
            className="font-mono text-[4.5px]"
            textAnchor="middle"
          >
            MERCHANT 02
          </text>
        </svg>
      );
    case 7:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="25"
            y="25"
            width="110"
            height="110"
            rx="3"
            stroke="#292823"
          />
          <path
            d="M 35 120 L 60 110 L 85 60 L 110 50 L 125 35"
            stroke="#292823"
            strokeWidth="1.5"
          />
          <motion.path
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, repeat: Infinity }}
            d="M 35 110 L 60 85 L 85 80 L 110 40 L 125 30"
            stroke="#00698c"
            strokeWidth="2"
          />
          <text
            x="80"
            y="120"
            fill="#d7d7d7"
            className="font-mono text-[5px] font-semibold"
            textAnchor="middle"
          >
            AMM CONSENSUS CURVE
          </text>
          <text
            x="80"
            y="127"
            fill="#00698c"
            className="font-mono text-[4.5px]"
            textAnchor="middle"
          >
            PHAROS PREDICTION POOL
          </text>
        </svg>
      );
    case 8:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <circle cx="80" cy="80" r="30" stroke="#292823" />
          <motion.circle
            cx="80"
            cy="80"
            r="45"
            stroke="#00698c"
            strokeOpacity="0.45"
            strokeDasharray="3,3"
            animate={shouldReduceMotion ? {} : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "80px 80px" }}
          />

          <circle cx="50" cy="80" r="3.5" fill="#292823" />
          <circle cx="110" cy="80" r="3.5" fill="#00698c" />
          <circle cx="80" cy="50" r="3.5" fill="#292823" />
          <circle cx="80" cy="110" r="3.5" fill="#00698c" />

          <text
            x="80"
            y="77"
            fill="#d7d7d7"
            className="font-mono text-[5.5px] font-semibold"
            textAnchor="middle"
          >
            BASE RPC NODES
          </text>
          <text
            x="80"
            y="87"
            fill="#00698c"
            className="font-mono text-[5px] font-bold uppercase"
            textAnchor="middle"
          >
            ON-CHAIN RISK ANALYZER
          </text>
        </svg>
      );
    case 9:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="55"
            y="15"
            width="50"
            height="130"
            rx="3"
            stroke="#292823"
          />

          <circle cx="80" cy="40" r="12" stroke="#292823" />
          <circle cx="80" cy="75" r="12" stroke="#292823" />
          <circle cx="80" cy="110" r="12" stroke="#292823" />

          <motion.circle
            animate={
              shouldReduceMotion
                ? { fill: "#ff3b30" }
                : { fill: ["#ff3b30", "rgba(0,0,0,0)", "#ff3b30"] }
            }
            transition={{ duration: 4, repeat: Infinity }}
            cx="80"
            cy="40"
            r="8"
          />
          <motion.circle
            animate={
              shouldReduceMotion
                ? { fill: "#00698c" }
                : { fill: ["rgba(0,0,0,0)", "#00698c", "rgba(0,0,0,0)"] }
            }
            transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            cx="80"
            cy="110"
            r="8"
          />

          <text
            x="80"
            y="134"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            PEDESTRIAN OVERRIDE
          </text>
        </svg>
      );
    case 10:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <motion.path
            animate={
              shouldReduceMotion
                ? {}
                : {
                    d: [
                      "M 20 80 Q 40 40 60 80 T 100 80 T 140 80",
                      "M 20 80 Q 40 120 60 80 T 100 80 T 140 80",
                      "M 20 80 Q 40 40 60 80 T 100 80 T 140 80",
                    ],
                  }
            }
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            stroke="#292823"
            strokeWidth="1.5"
            d="M 20 80 Q 40 40 60 80 T 100 80 T 140 80"
          />
          <motion.path
            animate={
              shouldReduceMotion
                ? {}
                : {
                    d: [
                      "M 20 80 Q 40 100 60 80 T 100 80 T 140 80",
                      "M 20 80 Q 40 20 60 80 T 100 80 T 140 80",
                      "M 20 80 Q 40 100 60 80 T 100 80 T 140 80",
                    ],
                  }
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            stroke="#00698c"
            strokeWidth="2"
            d="M 20 80 Q 40 100 60 80 T 100 80 T 140 80"
          />
          <text
            x="80"
            y="125"
            fill="#d7d7d7"
            className="font-mono text-[5px] font-semibold"
            textAnchor="middle"
          >
            SPEECH CADENCE SPECTRUM
          </text>
          <text
            x="80"
            y="133"
            fill="#00698c"
            className="font-mono text-[4.5px]"
            textAnchor="middle"
          >
            EMOTION MATRIX LOADED
          </text>
        </svg>
      );
    case 11:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="15"
            y="30"
            width="36"
            height="40"
            rx="2"
            stroke="#292823"
          />
          <rect
            x="62"
            y="30"
            width="36"
            height="40"
            rx="2"
            stroke="#00698c"
          />
          <rect
            x="109"
            y="30"
            width="36"
            height="40"
            rx="2"
            stroke="#292823"
          />

          <text
            x="33"
            y="52"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            NLP SEGMENT
          </text>
          <text
            x="80"
            y="52"
            fill="#00698c"
            className="font-mono text-[4px] font-semibold"
            textAnchor="middle"
          >
            PROMPT GEN
          </text>
          <text
            x="127"
            y="52"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            PPTX FILE
          </text>

          <path d="M 15 90 L 145 90" stroke="#292823" strokeDasharray="3,3" />
          <motion.circle
            initial={{ cx: 15 }}
            animate={shouldReduceMotion ? { cx: 80 } : { cx: 145 }}
            transition={{ duration: 4, repeat: Infinity }}
            cy="90"
            r="4"
            fill="#00698c"
          />
          <text
            x="80"
            y="112"
            fill="#d7d7d7"
            className="font-mono text-[4.5px]"
            textAnchor="middle"
          >
            STORYBOARD EXPORT TIMELINE
          </text>
        </svg>
      );
    case 12:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="25"
            y="25"
            width="50"
            height="50"
            rx="1"
            stroke="#292823"
          />
          <line x1="50" y1="25" x2="50" y2="75" stroke="#292823" />
          <line x1="25" y1="50" x2="75" y2="50" stroke="#292823" />

          <circle cx="120" cy="50" r="14" stroke="#00698c" strokeWidth="1.5" />
          <text
            x="120"
            y="53"
            fill="#00698c"
            className="font-mono text-[5px] font-bold"
            textAnchor="middle"
          >
            SOFTMAX
          </text>

          <motion.path
            d="M 75 50 L 106 50"
            stroke="#00698c"
            strokeWidth="1.5"
            strokeDasharray="3,3"
            animate={shouldReduceMotion ? {} : { strokeDashoffset: [12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <text
            x="90"
            y="44"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            Q x K^T
          </text>

          <path
            d="M 120 64 L 120 100 L 80 100"
            stroke="#292823"
            strokeWidth="1"
          />
          <circle cx="80" cy="100" r="3" fill="#00698c" />
          <text
            x="80"
            y="115"
            fill="#d7d7d7"
            className="font-mono text-[5px] font-semibold"
            textAnchor="middle"
          >
            ATTENTION WEIGHTS (V)
          </text>
        </svg>
      );
    case 13:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="16"
            y="38"
            width="36"
            height="28"
            rx="3"
            stroke="#292823"
          />
          <rect
            x="62"
            y="38"
            width="36"
            height="28"
            rx="3"
            stroke="#00698c"
          />
          <rect
            x="108"
            y="38"
            width="36"
            height="28"
            rx="3"
            stroke="#292823"
          />
          <motion.path
            d="M 52 52 L 62 52 M 98 52 L 108 52"
            stroke="#00698c"
            strokeWidth="1.5"
            strokeDasharray="3,3"
            animate={shouldReduceMotion ? {} : { strokeDashoffset: [12, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          />
          <text
            x="34"
            y="54"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            ATS CRAWL
          </text>
          <text
            x="80"
            y="54"
            fill="#00698c"
            className="font-mono text-[4px] font-semibold"
            textAnchor="middle"
          >
            QDRANT MATCH
          </text>
          <text
            x="126"
            y="54"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            PLAYWRIGHT
          </text>
          <circle cx="80" cy="102" r="4" fill="#00698c" />
          <path d="M 80 66 L 80 98" stroke="#00698c" strokeWidth="1" />
          <text
            x="80"
            y="120"
            fill="#d7d7d7"
            className="font-mono text-[4.8px] font-semibold"
            textAnchor="middle"
          >
            AUTONOMOUS APPLY ENGINE
          </text>
        </svg>
      );
    case 14:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="22"
            y="28"
            width="116"
            height="84"
            rx="4"
            stroke="#292823"
            strokeWidth="1.2"
          />
          <line x1="22" y1="44" x2="138" y2="44" stroke="#292823" />
          <circle cx="32" cy="36" r="2.2" fill="#00698c" />
          <circle cx="40" cy="36" r="2.2" fill="#d7d7d7" fillOpacity="0.4" />
          <circle cx="48" cy="36" r="2.2" fill="#292823" />
          <text
            x="32"
            y="60"
            fill="#00698c"
            className="font-mono text-[4.8px]"
          >
            $ cpt --epoch clear
          </text>
          <text
            x="32"
            y="74"
            fill="#d7d7d7"
            className="font-mono text-[4.5px]"
          >
            &gt; isolated PID buffer
          </text>
          <text
            x="32"
            y="88"
            fill="#00698c"
            className="font-mono text-[4.5px]"
          >
            &gt; secrets redacted [OK]
          </text>
          <motion.rect
            x="32"
            y="96"
            width="6"
            height="8"
            fill="#00698c"
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <text
            x="80"
            y="130"
            fill="#d7d7d7"
            className="font-mono text-[4.8px] font-semibold"
            textAnchor="middle"
          >
            PER-TERMINAL EPOCH CAPTURE
          </text>
        </svg>
      );
    case 15:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <text
            x="80"
            y="18"
            fill="#00698c"
            className="font-mono text-[4.8px] font-semibold tracking-wider"
            textAnchor="middle"
          >
            THE WORLD ARCHIVE
          </text>
          <text
            x="80"
            y="25"
            fill="#d7d7d7"
            fillOpacity="0.55"
            className="font-mono text-[3.5px] tracking-wider"
            textAnchor="middle"
          >
            SOLANA PREDICTION ORACLE LOOP
          </text>

          <circle
            cx="80"
            cy="78"
            r="40"
            stroke="#292823"
            strokeWidth="1.2"
          />
          <motion.circle
            cx="80"
            cy="78"
            r="34"
            stroke="#00698c"
            strokeWidth="1.5"
            strokeDasharray="36 28"
            animate={shouldReduceMotion ? {} : { rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "80px 78px" }}
          />
          <circle
            cx="80"
            cy="78"
            r="16"
            fill="#080807"
            stroke="#00698c"
            strokeWidth="1.4"
          />
          <ellipse cx="75" cy="76" rx="2.2" ry="4" fill="#d7d7d7" />
          <ellipse cx="85" cy="76" rx="2.2" ry="4" fill="#d7d7d7" />
          <path
            d="M 74 84 Q 80 88 86 84"
            stroke="#00698c"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          <rect
            x="64"
            y="31"
            width="32"
            height="10"
            rx="2"
            fill="#080807"
            stroke="#00698c"
          />
          <text
            x="80"
            y="38"
            fill="#d7d7d7"
            className="font-mono text-[3.8px]"
            textAnchor="middle"
          >
            CRYPTO
          </text>

          <rect
            x="10"
            y="73"
            width="32"
            height="10"
            rx="2"
            fill="#080807"
            stroke="#292823"
          />
          <text
            x="26"
            y="80"
            fill="#d7d7d7"
            className="font-mono text-[3.8px]"
            textAnchor="middle"
          >
            CULTURE
          </text>

          <rect
            x="118"
            y="73"
            width="32"
            height="10"
            rx="2"
            fill="#080807"
            stroke="#292823"
          />
          <text
            x="134"
            y="80"
            fill="#d7d7d7"
            className="font-mono text-[3.8px]"
            textAnchor="middle"
          >
            POLITICS
          </text>

          <rect
            x="64"
            y="115"
            width="32"
            height="10"
            rx="2"
            fill="#080807"
            stroke="#292823"
          />
          <text
            x="80"
            y="122"
            fill="#d7d7d7"
            className="font-mono text-[3.8px]"
            textAnchor="middle"
          >
            SPORTS
          </text>

          <text
            x="80"
            y="142"
            fill="#d7d7d7"
            className="font-mono text-[4.8px] font-semibold"
            textAnchor="middle"
          >
            38 STATIC MDX ROUTES
          </text>
          <text
            x="80"
            y="150"
            fill="#00698c"
            className="font-mono text-[3.8px]"
            textAnchor="middle"
          >
            REAL-TIME ORACLE CONSENSUS
          </text>
        </svg>
      );
    case 16:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <rect
            x="14"
            y="48"
            width="38"
            height="44"
            rx="3"
            stroke="#292823"
          />
          <rect
            x="108"
            y="48"
            width="38"
            height="44"
            rx="3"
            stroke="#00698c"
          />

          <motion.path
            d="M 52 62 L 108 62"
            stroke="#00698c"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            animate={shouldReduceMotion ? {} : { strokeDashoffset: [16, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 108 78 L 52 78"
            stroke="#d7d7d7"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeDasharray="4,4"
            animate={shouldReduceMotion ? {} : { strokeDashoffset: [16, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          />

          <text
            x="33"
            y="72"
            fill="#d7d7d7"
            className="font-mono text-[4.5px] font-semibold"
            textAnchor="middle"
          >
            MCU TX/RX
          </text>
          <text
            x="127"
            y="72"
            fill="#00698c"
            className="font-mono text-[4.5px] font-semibold"
            textAnchor="middle"
          >
            HOST UART
          </text>
          <text
            x="80"
            y="56"
            fill="#00698c"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            TX 115200 BAUD
          </text>
          <text
            x="80"
            y="89"
            fill="#d7d7d7"
            className="font-mono text-[4px]"
            textAnchor="middle"
          >
            RX RING BUFFER
          </text>
          <text
            x="80"
            y="122"
            fill="#d7d7d7"
            className="font-mono text-[4.8px] font-semibold"
            textAnchor="middle"
          >
            UNIVERSAL UART BRIDGE
          </text>
        </svg>
      );
    case 17:
      return (
        <svg
          className="h-full w-full fill-none stroke-white/5"
          viewBox="0 0 160 160"
        >
          <defs>
            <linearGradient id="edgecad-cyan-bright" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0095c7" />
              <stop offset="55%" stopColor="#00698c" />
              <stop offset="100%" stopColor="#00445c" />
            </linearGradient>
            <linearGradient id="edgecad-cyan-deep" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#005a78" />
              <stop offset="100%" stopColor="#002b3a" />
            </linearGradient>
            <linearGradient id="edgecad-edge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d7d7d7" />
              <stop offset="60%" stopColor="#7a8a92" />
              <stop offset="100%" stopColor="#292823" />
            </linearGradient>
            <linearGradient id="edgecad-dark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#292823" />
              <stop offset="100%" stopColor="#121210" />
            </linearGradient>
          </defs>

          {/* CAD Construction / Tangent Lines with Crosshairs */}
          <motion.g
            stroke="#d7d7d7"
            strokeWidth="0.4"
            animate={shouldReduceMotion ? {} : { opacity: [0.22, 0.55, 0.22] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <line x1="57" y1="25" x2="57" y2="89" />
            <line x1="54.5" y1="30" x2="59.5" y2="30" />
            <line x1="54.5" y1="82" x2="59.5" y2="82" />
            <line x1="53" y1="34" x2="86" y2="15" />
            <line x1="80" y1="14" x2="91" y2="20.5" />
            <line x1="87.5" y1="16" x2="87.5" y2="30" />
            <line x1="53" y1="78" x2="98" y2="96" />
            <line x1="82" y1="97" x2="103" y2="78" />
            <line x1="99" y1="78" x2="99" y2="90" />
          </motion.g>

          {/* Pure Isometric 3D "E" Brand Mark in #00698c / #292823 / #d7d7d7 */}
          <motion.g
            animate={shouldReduceMotion ? {} : { y: [-1, 1, -1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Extruded Undersides */}
            <polygon points="69,42 87,29 87,36 69,49" fill="url(#edgecad-dark)" />
            <polygon points="73,59 88,49 91,51 76,62" fill="url(#edgecad-dark)" />
            <polygon points="76,62 91,51 91,57 76,68" fill="#171714" />
            <polygon points="67,79 83,87 99,73 99,80 83,94 67,86" fill="url(#edgecad-dark)" />
            <polygon points="83,87 99,73 99,80 83,94" fill="#1c1c18" />

            {/* Left Spine Bevels */}
            <polygon points="57,30 63,34 63,80 57,82" fill="url(#edgecad-cyan-deep)" />
            <polygon points="63,34 69,38 69,72 63,80" fill="url(#edgecad-cyan-bright)" />

            {/* Top Arm */}
            <polygon points="57,30 80,16 87,20 63,34" fill="url(#edgecad-cyan-bright)" />
            <polygon points="63,34 87,20 87,29 69,40" fill="#005573" />

            {/* Middle Arm */}
            <polygon points="69,52 84,42 91,46 76,56" fill="url(#edgecad-cyan-bright)" />
            <polygon points="76,56 91,46 91,51 76,61" fill="url(#edgecad-edge)" />
            <polygon points="63,59 69,52 76,56 69,65" fill="#004c66" />

            {/* Bottom Arm & Hook */}
            <polygon points="57,82 63,80 83,87 83,94" fill="url(#edgecad-cyan-deep)" />
            <polygon points="63,80 69,72 83,79 83,87" fill="#005a78" />
            <polygon points="83,79 95,69 99,73 83,87" fill="url(#edgecad-cyan-bright)" />

            {/* Edge Highlights */}
            <polyline
              points="57,30 63,34 63,80 83,87 99,73"
              stroke="url(#edgecad-edge)"
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
            <line x1="63" y1="34" x2="87" y2="20" stroke="#7dd3fc" strokeWidth="0.5" strokeOpacity="0.65" />
            <line x1="76" y1="56" x2="91" y2="46" stroke="#d7d7d7" strokeWidth="0.5" strokeOpacity="0.7" />
          </motion.g>

          {/* Subtle Parametric Scan Line */}
          {!shouldReduceMotion && (
            <motion.line
              x1="54"
              y1="26"
              x2="102"
              y2="26"
              stroke="#00698c"
              strokeWidth="0.6"
              strokeOpacity="0.55"
              animate={{ y1: [24, 90, 24], y2: [24, 90, 24] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {/* Brand Wordmark: EDGECAD */}
          <text
            x="80"
            y="114"
            textAnchor="middle"
            className="font-sans text-[11px] font-extrabold tracking-[0.16em]"
          >
            <tspan fill="#d7d7d7">EDGE</tspan>
            <tspan fill="#00698c">CAD</tspan>
          </text>
          <text
            x="80"
            y="124"
            fill="#00698c"
            className="font-mono text-[4px] tracking-[0.14em]"
            textAnchor="middle"
          >
            TEXT-TO-CAD AI WORKSPACE
          </text>
        </svg>
      );
    default:
      return null;
  }
}
