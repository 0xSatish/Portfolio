"use client";

import { mySkills, skillCategories } from "@/config/skills";
import { Code } from "@/svgs/essentials/Code";

import { Container } from "../common/Container";
import { Heading } from "../common/Heading";

const SkillsCarousel = () => {
  const skills = [...mySkills, ...mySkills];

  return (
    <Container>
      <Heading as="h2" Icon={<Code />}>
        Technical Skills
      </Heading>

      <div className="group relative w-full overflow-hidden py-6">
        <div className="animate-marquee flex w-max items-center gap-3">
          {skills.map(({ name, icon: Icon }, index) => (
            <div
              key={`${name}-${index}`}
              className="flex h-10 w-fit shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100 px-4 text-sm font-medium whitespace-nowrap text-neutral-600 transition-transform duration-200 dark:border-neutral-200/10 dark:bg-neutral-900 dark:text-neutral-400"
            >
              <span className="flex size-5 shrink-0 items-center justify-center [&>svg]:size-full">
                <Icon />
              </span>
              <span>{name}</span>
            </div>
          ))}
        </div>

        <div className="from-background pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-linear-to-r to-transparent sm:w-24" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-linear-to-l to-transparent sm:w-24" />
      </div>

      <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2">
        {skillCategories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.id}
              className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-5 dark:border-neutral-800 dark:bg-neutral-900/40"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                  <Icon className="size-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {category.title}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-neutral-200/80 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950/70 dark:text-neutral-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Container>
  );
};

export { SkillsCarousel };
