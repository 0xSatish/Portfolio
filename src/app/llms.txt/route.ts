import { education, experience } from "@/config/experience";
import { heroConfig } from "@/config/hero";
import { pageMetaData, siteConfig } from "@/config/meta";
import { getProjects } from "@/lib/projects";

export async function GET() {
  const projects = await getProjects();
  const baseUrl = siteConfig.url;

  const profileLines = heroConfig.socialLinks.map((item) => {
    if (item.value.startsWith("mailto:")) {
      return `- Email: ${item.value.replace(/^mailto:/, "")}`;
    }
    return `- ${item.name}: ${item.value}`;
  });

  const projectLines = projects.map((project) => {
    const links = [`${baseUrl}/projects/${project.slug}`];
    if (project.live) links.push(`Live: ${project.live}`);
    if (project.githubLink) links.push(`GitHub: ${project.githubLink}`);
    return `- [${project.shortTitle}](${links[0]}): ${project.description}${links.length > 1 ? ` (${links.slice(1).join(", ")})` : ""}`;
  });

  const experienceLines = experience.map(
    (item) =>
      `- ${item.post} at ${item.company} (${item.duration}, ${item.place}): ${item.description}`
  );

  const educationLines = education.map(
    (edu) =>
      `- ${edu.degree} in ${edu.field}, ${edu.institution} (${edu.duration}, ${edu.location})`
  );

  const body = `# ${heroConfig.name}

> ${pageMetaData["/"].description}

## About

- Name: ${heroConfig.name}
- Role: ${heroConfig.title} (${heroConfig.professions.join(", ")})
- Institution: ${heroConfig.institution}
- Location: ${heroConfig.location}
- Website: ${baseUrl}
- Summary: Electronics and Communication Engineering student at NIT Agartala focused on Embedded Systems, Embedded Linux, Physical AI, Edge AI, hardware-software integration, and practical engineering tools.

## Projects

${projectLines.join("\n")}

- [All Projects](${baseUrl}/projects)

## Experience

${experienceLines.join("\n")}

## Education

${educationLines.join("\n")}

- [Experience & Education](${baseUrl}/work)

## Pages

- [Home](${baseUrl})
- [Resume](${baseUrl}/resume)
- [Contact](${baseUrl}/contact)
- [Gears](${baseUrl}/gears)
- [Setup](${baseUrl}/setup)

## How to Reach Me

- [Contact Form](${baseUrl}/contact)
- Phone: ${heroConfig.phone}
${profileLines.join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
