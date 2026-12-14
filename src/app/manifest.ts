import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/meta";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} | Edge AI & Embedded Systems Engineer`,
    short_name: siteConfig.name,
    description: siteConfig.desc,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
