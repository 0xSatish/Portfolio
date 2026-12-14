"use client";

import { useState } from "react";

import Link from "next/link";

import { LayoutGrid, TextAlignStart } from "lucide-react";

import { ArrowUpRight } from "@/svgs/essentials/ArrowUpRight";
import { Project as ProjectIcon } from "@/svgs/essentials/Project";
import { Github } from "@/svgs/socials/Github";
import type { Project } from "@/types/projects";

import { Container } from "../common/Container";
import { Heading } from "../common/Heading";
import { Reveal } from "../common/Reveal";
import { ProjectCard } from "../projects/ProjectCard";
import { ProjectLoopSvg } from "./ProjectLoopSvg";

type ProjectsViewProps = {
  projects: (Project & { slug: string })[];
  showHeading?: boolean;
};

const CATEGORIES = [
  "All",
  "Embedded Systems & Electronics",
  "Edge AI & Machine Learning",
  "Software & Developer Tools",
  "Web3 & Blockchain",
];

const ProjectsView = ({
  projects,
  showHeading = true,
}: ProjectsViewProps) => {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.about === selectedCategory);

  return (
    <Reveal delay={0.3}>
      <Container className="">
        <div className="flex items-center justify-between">
          {showHeading ? (
            <Heading
              as="h2"
              Icon={<ProjectIcon className="size-6" />}
              className="mt-2"
            >
              Projects ({filtered.length})
            </Heading>
          ) : (
            <div />
          )}

          <div className="mt-2 flex items-center gap-5 rounded-lg">
            <button aria-label="List view" onClick={() => setView("list")}>
              <TextAlignStart className="hover:text-accent-foreground size-6 text-neutral-500" />
            </button>

            <button aria-label="Grid view" onClick={() => setView("grid")}>
              <LayoutGrid className="hover:text-accent-foreground size-6 text-neutral-500" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.filter(
            (cat) => cat === "All" || projects.some((p) => p.about === cat)
          ).map((category) => {
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.about === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  selectedCategory === category
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
                    : "border-neutral-200 bg-neutral-100/70 text-neutral-600 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {view === "grid" ? (
          <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
            {filtered.map((project, index) => (
              <Reveal delay={Math.min(index * 0.08, 0.4)} key={project.slug}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-col gap-5">
              {filtered.map((project, index) => (
                <Reveal delay={Math.min(index * 0.06, 0.35)} key={project.slug}>
                  <div className="group hover:bg-muted/30 flex flex-col rounded-xl transition-colors sm:flex-row sm:items-center sm:p-4 md:gap-4 md:p-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-[#080807] sm:w-44 dark:border-neutral-800"
                    >
                      <ProjectLoopSvg slug={project.slug} />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link href={`/projects/${project.slug}`}>
                        <Heading
                          as="h3"
                          className="group-hover:text-muted-foreground mt-2 font-medium transition-colors sm:mt-0"
                        >
                          {project.shortTitle}
                        </Heading>
                      </Link>

                      <p className="text-muted-foreground mt-1 line-clamp-2 max-w-sm text-sm leading-6">
                        {project.description}
                      </p>

                      <p className="text-muted-foreground mt-2 text-xs">
                        {project.tool}
                      </p>
                    </div>

                    <div className="mt-2 flex shrink-0 items-center gap-2 sm:mt-0 sm:ml-auto">
                      {project.githubLink && (
                        <Link
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.shortTitle} source code`}
                        >
                          <Github className="size-4" />
                        </Link>
                      )}

                      <Link
                        href={`/projects/${project.slug}`}
                        className="flex items-center gap-2 opacity-70 transition duration-200 group-hover:opacity-100"
                      >
                        <ArrowUpRight className={"size-5"} />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        )}
      </Container>
    </Reveal>
  );
};

export { ProjectsView };
