"use client";

import { useEffect, useState } from "react";

import { motion } from "motion/react";

import { instrumentSerif } from "@/config/font";
import { heroConfig } from "@/config/hero";

import { Reveal } from "../common/Reveal";
import { RimLink } from "../common/RimButton";
import LiquidHoverPreview from "./LiquidHoverPreview";
import { SocialLiquidPreview, SocialTrigger } from "./SocialLiquidPreview";

export const HeroInfo = () => {
  const {
    name,
    title,
    institution,
    location,
    description,
    socialLinks,
    professions,
    floatingSkills,
  } = heroConfig;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!professions.length) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % professions.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [professions.length]);

  return (
    <div className="mt-5 md:mt-20">
      <Reveal delay={0.3}>
        <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <h1
            className={`${instrumentSerif.className} text-3xl font-bold tracking-wide uppercase italic sm:text-4xl`}
          >
            {name}
          </h1>

          <svg
            viewBox="0 0 24 24"
            className="ml-1 size-5 fill-current text-[#1D9BF0]"
            role="img"
            aria-label="Verified engineer profile"
          >
            <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .495.083.965.238 1.4-1.272.65-2.147 2.02-2.147 3.6 0 1.457.748 2.795 1.867 3.48-.05.19-.083.39-.083.595 0 2.21 1.71 3.998 3.818 3.998.47 0 .92-.084 1.336-.25.62 1.333 1.926 2.25 3.437 2.25s2.817-.917 3.437-2.25c.415-.165.866-.25 1.336-.25 2.11 0 3.818-1.79 3.818-4 0-.205-.034-.405-.084-.595 1.12-.685 1.868-2.023 1.868-3.48zm-11.454 4.34-3.32-3.32 1.415-1.415 1.905 1.905 4.775-4.775 1.415 1.415-6.19 6.19z" />
          </svg>
        </div>
      </Reveal>

      <Reveal delay={0.35}>
        <p className="mt-1 text-center font-mono text-xs tracking-wider text-neutral-500 uppercase md:text-left">
          {institution} &middot; {location}
        </p>
      </Reveal>

      <Reveal delay={0.4}>
        <p className="my-2 text-center text-sm text-neutral-500 md:text-left md:text-lg lg:text-xl">
          I&apos;m an{" "}
          <span className="text-foreground relative mx-1.5 inline-block whitespace-nowrap border border-blue-600 px-1.5 py-0.5">
            <span className="absolute -top-0.5 -left-0.5 size-1 bg-blue-500" />
            <span className="absolute -top-0.5 -right-0.5 size-1 bg-blue-500" />
            <span className="absolute -bottom-0.5 -left-0.5 size-1 bg-blue-500" />
            <span className="absolute -right-0.5 -bottom-0.5 size-1 bg-blue-500" />
            {title}
          </span>{" "}
          &amp;{" "}
          <span className="relative mt-2 inline-grid h-[1.5em] text-left align-bottom font-medium text-neutral-900 md:mt-0 md:h-auto dark:text-neutral-100">
            {professions.map((profession, i) => (
              <motion.span
                key={profession}
                initial={false}
                animate={{
                  opacity: index === i ? 1 : 0,
                  filter: index === i ? "blur(0px)" : "blur(4px)",
                  y: index === i ? 0 : 5,
                }}
                transition={{ duration: 0.3 }}
                className={`col-start-1 row-start-1 whitespace-nowrap ${
                  index === i ? "relative" : "pointer-events-none absolute"
                }`}
              >
                {profession}
              </motion.span>
            ))}
          </span>
        </p>

        <p className="mt-2 max-w-2xl text-center text-sm leading-relaxed text-neutral-600 md:text-left dark:text-neutral-400">
          {description}
        </p>
      </Reveal>

      <Reveal delay={0.42}>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5 md:justify-start">
          {floatingSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-neutral-200 bg-neutral-100/80 px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-400"
            >
              {skill}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.44}>
        <LiquidHoverPreview />
      </Reveal>

      <Reveal delay={0.46}>
        <div className="my-4 flex flex-wrap items-center justify-center gap-4 md:justify-start">
          <RimLink href="/contact">Get in touch</RimLink>
          <RimLink href="/assets/NAGALLA_SATISH.pdf" target="_blank">
            Download Resume
          </RimLink>
        </div>
      </Reveal>

      <Reveal delay={0.5}>
        <SocialLiquidPreview placement="top" className="mx-auto my-3 md:mx-0">
          <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              const previewMeta: Record<
                string,
                { handle: string; subtitle: string }
              > = {
                Github: {
                  handle: "github.com/0xSatish",
                  subtitle: "Embedded Systems, Edge AI & Web3 repositories",
                },
                LinkedIn: {
                  handle: "linkedin.com/in/nagallasatish",
                  subtitle: "Nagalla Satish · NIT Agartala",
                },
                Mail: {
                  handle: "satishnagalla0@gmail.com",
                  subtitle: "Direct engineering & internship inquiries",
                },
              };
              const meta = previewMeta[item.name] ?? {
                handle: item.name,
                subtitle: "Nagalla Satish",
              };

              return (
                <SocialTrigger
                  key={item.id}
                  href={item.value}
                  icon={<Icon className="size-7" />}
                  card={{
                    id: String(item.id),
                    label: item.name,
                    handle: meta.handle,
                    subtitle: meta.subtitle,
                  }}
                />
              );
            })}
          </div>
        </SocialLiquidPreview>
      </Reveal>
    </div>
  );
};
