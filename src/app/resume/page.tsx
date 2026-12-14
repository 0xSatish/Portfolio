import type { Metadata } from "next";

import { Download } from "lucide-react";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { RimLink } from "@/components/common/RimButton";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { generateContentMetadata } from "@/lib/stats/seo";

export function generateMetadata(): Metadata {
  return generateContentMetadata({
    title: "Resume - Nagalla Satish",
    description:
      "View and download Nagalla Satish's engineering resume, education, technical skills, and project experience.",
    image: "/meta/resume.webp",
    path: "/resume",
    type: "website",
  });
}

export default function ResumePage() {
  return (
    <Container className="mt-5 px-4 md:px-6 lg:px-0">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Heading as="h1">Resume</Heading>
            <SubHeading>
              View and download my engineering resume (PDF).
            </SubHeading>
          </div>
          <RimLink
            href="/assets/NAGALLA_SATISH.pdf"
            target="_blank"
            download="NAGALLA_SATISH.pdf"
          >
            <Download className="mr-2 size-4" />
            Download PDF
          </RimLink>
        </div>

        <Separator className="my-5 mt-10" />
      </Reveal>

      <Reveal delay={0.1}>
        <div
          className="border-border bg-muted/30 my-6 overflow-hidden rounded-lg border"
          style={{ animationDelay: "0.1s" }}
        >
          <iframe
            src="/assets/NAGALLA_SATISH.pdf"
            title="Nagalla Satish Resume"
            className="h-140 w-full md:min-h-200"
          />
        </div>
      </Reveal>
    </Container>
  );
}
