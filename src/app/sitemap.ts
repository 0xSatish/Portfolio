import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/meta";
import { getProjects } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  const projects = await getProjects();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/projects",
    "/work",
    "/resume",
    "/contact",
    "/gears",
    "/setup",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
