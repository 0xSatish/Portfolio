import type { Metadata } from "next";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { ProjectsView } from "@/components/projects/ProjectsView";
import { Separator } from "@/components/ui/separator";
import { getProjects } from "@/lib/projects";
import { generateContentMetadata } from "@/lib/stats/seo";

export function generateMetadata(): Metadata {
  return generateContentMetadata({
    title: "Projects - Nagalla Satish",
    description:
      "Explore all 13 engineering projects across Embedded Systems, Automotive CAN, Edge AI, Machine Learning, Software Tools, and Web3.",
    image: "/projects/vehicle-health-monitor.png",
    path: "/projects",
    type: "website",
  });
}

export default async function Page() {
  const projects = await getProjects();

  return (
    <Container className="mt-5 px-4 md:px-6 lg:px-0">
      <Reveal>
        <Heading as="h1">Projects</Heading>

        <SubHeading>
          All {projects.length} engineering projects across Embedded Systems,
          Automotive, Edge AI, Software, and Web3.
        </SubHeading>

        <Separator className="my-5 mt-10" />
      </Reveal>

      <ProjectsView projects={projects} showHeading={false} />
    </Container>
  );
}
