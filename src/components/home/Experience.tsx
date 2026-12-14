"use client";

import { useState } from "react";

import { Award, ChevronDown, GraduationCap } from "lucide-react";

import { achievements, education, experience } from "@/config/experience";
import { Experience as Exp } from "@/svgs/essentials/Experience";

import { Container } from "../common/Container";
import { Heading } from "../common/Heading";
import { Button } from "../ui/button";

const Experience = () => {
  const [expanded, setExpanded] = useState<number[]>([1, 2]);

  const toggleExperience = (id: number) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <Container>
      <Heading
        as="h2"
        className="-ml-1.5 flex items-center gap-2"
        Icon={<Exp className={"size-6"} />}
      >
        Experience
      </Heading>

      <div className="relative mt-8">
        <div className="absolute -top-5 bottom-0 left-1.25 w-px bg-neutral-200 dark:bg-neutral-800" />

        <div className="flex flex-col gap-8">
          {experience.slice(0, 3).map((item) => {
            const isExpanded = expanded.includes(item.id);

            return (
              <article key={item.id} className="group relative py-2">
                <span className="ring-background absolute top-3.5 left-0 z-10 size-2.75 rounded-full bg-neutral-500 ring-4" />

                <div className="pl-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-neutral-800 dark:text-neutral-200">
                          {item.post}
                        </h3>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`Toggle ${item.post} details`}
                          onClick={() => toggleExperience(item.id)}
                          className="rounded-md p-1 text-neutral-400 transition hover:bg-neutral-200 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white"
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 group-hover:opacity-100 ${
                              isExpanded
                                ? "rotate-180 opacity-100"
                                : "opacity-60"
                            }`}
                          />
                        </button>
                      </div>

                      <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                        {item.company} &middot; {item.place}
                      </p>
                    </div>

                    <p className="text-sm text-neutral-500 sm:text-right">
                      {item.duration}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                    {item.description}
                  </p>

                  {isExpanded && (
                    <div className="mt-5 space-y-4">
                      <div>
                        <h4 className="mb-3 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                          Technologies &amp; Tools
                        </h4>

                        <div className="flex flex-wrap gap-2">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="border-border bg-muted/50 text-foreground inline-flex items-center rounded-md border border-dashed px-2.5 py-1.5 text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="mb-2 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                          Key Responsibilities
                        </h4>

                        <ul className="space-y-2">
                          {item.points.map((point) => (
                            <li
                              key={point}
                              className="text-sm leading-6 text-neutral-600 dark:text-neutral-400"
                            >
                              <span className="mr-2">&bull;</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {experience.length > 3 && (
        <div className="flex justify-center">
          <Button variant={"outline"} className={"my-5 w-fit"}>
            Show all work experiences
          </Button>
        </div>
      )}

      {/* Education */}
      <div className="mt-14">
        <Heading
          as="h2"
          className="-ml-1.5 flex items-center gap-2"
          Icon={<GraduationCap className="size-6" />}
        >
          Education
        </Heading>

        <div className="relative mt-8">
          <div className="absolute -top-5 bottom-0 left-1.25 w-px bg-neutral-200 dark:bg-neutral-800" />

          <div className="flex flex-col gap-6">
            {education.map((edu) => (
              <article key={edu.id} className="relative py-1">
                <span className="ring-background absolute top-2.5 left-0 z-10 size-2.75 rounded-full bg-neutral-500 ring-4" />
                <div className="pl-8">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row">
                    <div>
                      <h3 className="font-bold text-neutral-800 dark:text-neutral-200">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                        {edu.degree} in {edu.field}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        {edu.location} &middot; {edu.status}
                      </p>
                    </div>
                    <p className="text-sm text-neutral-500 sm:text-right">
                      {edu.duration}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements & Certifications */}
      <div className="mt-14">
        <Heading
          as="h2"
          className="-ml-1.5 flex items-center gap-2"
          Icon={<Award className="size-6" />}
        >
          Achievements &amp; Certifications
        </Heading>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-4 dark:border-neutral-800 dark:bg-neutral-900/40"
            >
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono tracking-wider text-neutral-500 uppercase">
                <span>{item.badge}</span>
                <span>{item.year}</span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {item.title}
                </h3>
                <span className="rounded-md border border-neutral-200 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                  {item.tag}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export { Experience };
