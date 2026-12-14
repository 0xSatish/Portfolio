"use client";

import { useId, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { AnimatePresence, motion } from "motion/react";

import { ProjectLoopSvg } from "../projects/ProjectLoopSvg";

type CardKey = "Satish" | "embedded" | "autonomous" | "here";

type CardData = {
  key: CardKey;
  imgSrc?: string;
  svgSlug?: string;
  rotate: number;
};

const CARDS: Record<CardKey, CardData> = {
  Satish: {
    key: "Satish",
    imgSrc: "/assets/satish.webp",
    rotate: -1,
  },
  embedded: {
    key: "embedded",
    svgSlug: "vehicle-health-monitor",
    rotate: 2,
  },
  autonomous: {
    key: "autonomous",
    svgSlug: "edgecad",
    rotate: -2,
  },
  here: {
    key: "here",
    rotate: 0,
  },
};

const CARD_W = 180;
const CARD_H = 140;

const SVGFilter = ({ id }: { id: string }) => (
  <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
    <defs>
      <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
        <feColorMatrix
          in="blur"
          type="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -12"
          result="goo"
        />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>
    </defs>
  </svg>
);

type AnchorRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

const LiquidHoverPreview = () => {
  const filterId = `gooey-text-${useId()}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<CardData | null>(null);
  const [anchor, setAnchor] = useState<AnchorRect>({ x: 0, y: 0, w: 0, h: 0 });

  const handleEnter = (key: CardKey, e: React.MouseEvent<HTMLSpanElement>) => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const wRect = e.currentTarget.getBoundingClientRect();

    setAnchor({
      x: wRect.left - cRect.left,
      y: wRect.top - cRect.top,
      w: wRect.width,
      h: wRect.height,
    });
    setActiveCard(CARDS[key]);
  };

  const cardX = anchor.x + anchor.w / 2 - CARD_W / 2;
  const cardY = anchor.y - CARD_H - 14;

  const originX = anchor.x + anchor.w / 2 - CARD_W / 2;
  const originY = anchor.y + anchor.h / 2 - CARD_H / 2;

  const seedSize = 20;
  const seedX = anchor.x + anchor.w / 2 - seedSize / 2;
  const seedY = anchor.y + anchor.h / 2 - seedSize / 2;

  const spring = {
    type: "spring" as const,
    stiffness: 260,
    damping: 22,
    mass: 0.9,
  };

  return (
    <div ref={containerRef} className="relative z-50 overflow-visible">
      <SVGFilter id={filterId} />

      <div
        aria-hidden="true"
        style={{ filter: `url(#${filterId})` }}
        className="pointer-events-none absolute inset-0 z-40 overflow-visible"
      >
        <AnimatePresence>
          {activeCard && (
            <>
              <motion.div
                key={`goo-seed-${activeCard.key}`}
                initial={{ opacity: 0.85, x: seedX, y: seedY, scale: 1 }}
                animate={{ opacity: 0, x: seedX, y: seedY - 12, scale: 0.2 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                style={{ width: seedSize, height: seedSize }}
                className="absolute top-0 left-0 rounded-full bg-neutral-700 dark:bg-neutral-800"
              />

              <motion.div
                key={`goo-card-${activeCard.key}`}
                initial={{
                  opacity: 0,
                  x: originX,
                  y: originY,
                  scale: 0.2,
                  rotate: 0,
                }}
                animate={{
                  opacity: 1,
                  x: cardX,
                  y: cardY,
                  scale: 1,
                  rotate: activeCard.rotate,
                }}
                exit={{
                  opacity: 0,
                  x: originX,
                  y: originY,
                  scale: 0.2,
                  rotate: 0,
                }}
                transition={spring}
                style={{ width: CARD_W, height: CARD_H }}
                className="absolute top-0 left-0 rounded-2xl bg-neutral-800 dark:bg-neutral-800"
              />
            </>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {activeCard && (
          <motion.div
            key={`sharp-card-${activeCard.key}`}
            initial={{
              opacity: 0,
              x: originX,
              y: originY,
              scale: 0.2,
              rotate: 0,
            }}
            animate={{
              opacity: 1,
              x: cardX,
              y: cardY,
              scale: 1,
              rotate: activeCard.rotate,
            }}
            exit={{
              opacity: 0,
              x: originX,
              y: originY,
              scale: 0.2,
              rotate: 0,
            }}
            transition={spring}
            style={{ width: CARD_W, height: CARD_H }}
            className="pointer-events-none absolute top-0 left-0 z-50 flex flex-col p-1"
          >
            <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/15 bg-[#080807] shadow-2xl">
              {activeCard.imgSrc ? (
                <Image
                  src={activeCard.imgSrc}
                  alt="Nagalla Satish"
                  fill
                  sizes={`${CARD_W}px`}
                  priority
                  className="object-cover object-top"
                />
              ) : activeCard.svgSlug ? (
                <ProjectLoopSvg slug={activeCard.svgSlug} />
              ) : (
                <div className="flex size-full flex-col justify-between p-3.5 text-left">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-mono text-[9px] tracking-wider text-[#00698c] uppercase">
                      RESUME // PDF
                    </span>
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Nagalla Satish
                    </p>
                    <p className="mt-0.5 text-[10px] text-neutral-400">
                      Edge AI &amp; Embedded Systems
                    </p>
                    <p className="mt-2 font-mono text-[9px] text-neutral-500">
                      NAGALLA_SATISH.pdf
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 mt-5 flex flex-col gap-5 leading-relaxed text-neutral-600 dark:text-neutral-400">
        <div>
          <p className="mb-2 font-medium text-neutral-900 dark:text-neutral-100">
            about me.
          </p>
          <p>
            I&apos;m{" "}
            <HoverTrigger
              word="Satish"
              onMouseEnter={(e) => handleEnter("Satish", e)}
              onMouseLeave={() => setActiveCard(null)}
            />
            , an Electronics and Communication Engineering graduate from{" "}
            <SelectionBadge color="blue">NIT Agartala</SelectionBadge> focused
            on{" "}
            <HoverTrigger
              word="embedded systems"
              onMouseEnter={(e) => handleEnter("embedded", e)}
              onMouseLeave={() => setActiveCard(null)}
            />
            , <SelectionBadge color="emerald">Embedded Linux</SelectionBadge>,
            and{" "}
            <HoverTrigger
              word="Physical AI"
              onMouseEnter={(e) => handleEnter("autonomous", e)}
              onMouseLeave={() => setActiveCard(null)}
            />
            . My work centers on{" "}
            <SelectionBadge color="purple">
              hardware-software integration
            </SelectionBadge>
            , <SelectionBadge color="amber">Edge AI</SelectionBadge> perception
            pipelines, and building practical engineering systems in C, C++,
            and Python.
          </p>
        </div>

        <p>
          Alongside embedded and autonomous systems, I build{" "}
          <SelectionBadge color="cyan">developer tools</SelectionBadge>,{" "}
          <SelectionBadge color="indigo">ML &amp; AI pipelines</SelectionBadge>,
          and explore{" "}
          <SelectionBadge color="rose">Web3 protocols</SelectionBadge> and
          prediction market tooling.
        </p>

        <p>
          View my formal <SelectionBadge color="amber">resume</SelectionBadge>{" "}
          <Link href="/resume">
            <HoverTrigger
              word="here."
              onMouseEnter={(e) => handleEnter("here", e)}
              onMouseLeave={() => setActiveCard(null)}
            />
          </Link>
        </p>
      </div>
    </div>
  );
};

type BadgeColor =
  | "blue"
  | "emerald"
  | "purple"
  | "amber"
  | "rose"
  | "cyan"
  | "indigo";

const BADGE_STYLES: Record<
  BadgeColor,
  { border: string; handle: string; bg: string }
> = {
  blue: {
    border: "border-blue-600",
    handle: "bg-blue-500",
    bg: "bg-blue-500/5",
  },
  emerald: {
    border: "border-emerald-600",
    handle: "bg-emerald-500",
    bg: "bg-emerald-500/5",
  },
  purple: {
    border: "border-purple-600",
    handle: "bg-purple-500",
    bg: "bg-purple-500/5",
  },
  amber: {
    border: "border-amber-600",
    handle: "bg-amber-500",
    bg: "bg-amber-500/5",
  },
  rose: {
    border: "border-rose-600",
    handle: "bg-rose-500",
    bg: "bg-rose-500/5",
  },
  cyan: {
    border: "border-cyan-600",
    handle: "bg-cyan-500",
    bg: "bg-cyan-500/5",
  },
  indigo: {
    border: "border-indigo-600",
    handle: "bg-indigo-500",
    bg: "bg-indigo-500/5",
  },
};

const SelectionBadge = ({
  children,
  color = "blue",
}: {
  children: React.ReactNode;
  color?: BadgeColor;
}) => {
  const [hovered, setHovered] = useState(false);
  const styles = BADGE_STYLES[color];

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-block cursor-default px-1 py-0.5 transition-colors duration-200 hover:text-neutral-900 dark:hover:text-neutral-100"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 border ${styles.border} ${styles.bg}`}
          >
            <span
              className={`absolute -top-0.5 -left-0.5 size-1 ${styles.handle}`}
            />
            <span
              className={`absolute -top-0.5 -right-0.5 size-1 ${styles.handle}`}
            />
            <span
              className={`absolute -bottom-0.5 -left-0.5 size-1 ${styles.handle}`}
            />
            <span
              className={`absolute -right-0.5 -bottom-0.5 size-1 ${styles.handle}`}
            />
          </motion.span>
        )}
      </AnimatePresence>
      <span className="relative z-10">{children}</span>
    </span>
  );
};

const HoverTrigger = ({
  word,
  onMouseEnter,
  onMouseLeave,
}: {
  word: string;
  onMouseEnter: (e: React.MouseEvent<HTMLSpanElement>) => void;
  onMouseLeave: () => void;
}) => {
  return (
    <span
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="relative inline-block cursor-pointer font-medium text-neutral-900 underline decoration-neutral-400/60 decoration-dashed underline-offset-4 dark:text-neutral-100"
    >
      {word}
    </span>
  );
};

export default LiquidHoverPreview;
