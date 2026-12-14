import type { Metadata } from "next";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { achievements, education, experience } from "@/config/experience";
import { generateContentMetadata } from "@/lib/stats/seo";

export function generateMetadata(): Metadata {
  return generateContentMetadata({
    title: "Experience & Education - Nagalla Satish",
    description:
      "Explore Nagalla Satish's engineering internships, academic background at NIT Agartala, and achievements.",
    image: "/meta/work.webp",
    path: "/work",
    type: "website",
  });
}

export default function Page() {
  return (
    <Container className="mt-5 px-4 md:px-6 lg:px-0">
      <Reveal>
        <Heading as="h1">Experience &amp; Education</Heading>
        <SubHeading>
          Engineering internships, academic background, and verified
          achievements.
        </SubHeading>
        <Separator className="my-5 mt-10" />
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-col gap-8">
          {experience.map((item, id) => (
            <Reveal key={item.id} delay={id * 0.08}>
              <article className="group relative py-2">
                <div>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <h2 className="font-bold text-neutral-800 dark:text-neutral-200">
                        {item.company}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                        {item.post}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-neutral-500 sm:text-right">
                        {item.duration}
                      </p>
                      <p className="mt-1 text-sm text-neutral-500 sm:text-right">
                        {item.place}
                      </p>
                    </div>
                  </div>

                  <div className="my-2 h-px w-full bg-neutral-200 dark:bg-neutral-800" />

                  <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                    {item.description}
                  </p>

                  <div className="mt-5 space-y-4">
                    <div>
                      <h3 className="mb-3 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                        Technologies &amp; Tools
                      </h3>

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
                      <h3 className="mb-2 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                        Key Responsibilities
                      </h3>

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
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Separator className="my-10" />

      <Reveal delay={0.15}>
        <Heading as="h2">Education</Heading>
        <div className="mt-6 flex flex-col gap-6">
          {education.map((edu) => (
            <article
              key={edu.id}
              className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-5 dark:border-neutral-800 dark:bg-neutral-900/40"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row">
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-neutral-100">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    {edu.degree} in {edu.field}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {edu.location} &middot; {edu.status}
                  </p>
                </div>
                <p className="text-sm text-neutral-500 sm:text-right">
                  {edu.duration}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Separator className="my-10" />

      <Reveal delay={0.2}>
        <Heading as="h2">Achievements &amp; Certifications</Heading>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
      </Reveal>
    </Container>
  );
}
