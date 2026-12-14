import { heroConfig as item } from "./hero";

const siteUrl = (process.env.SITE_URL || "http://localhost:3000").replace(
  /\/+$/,
  ""
);

export const siteConfig = {
  name: item.name,
  title: `${item.name} | ${item.title}`,
  desc: "Portfolio of Nagalla Satish, an Embedded Systems and Edge AI Engineer focused on Embedded Linux, electronics, intelligent systems, machine learning, and software development.",
  url: siteUrl,
  ogImage: "/assets/satish.webp",

  author: {
    name: item.name,
    twitter: "",
    github: "0xSatish",
    linkedin: "nagallasatish",
    email: item.email,
  },

  keywords: [
    "Nagalla Satish",
    "Edge AI Engineer",
    "Embedded Systems Engineer",
    "Embedded Linux",
    "Physical AI",
    "Firmware",
    "C",
    "C++",
    "Python",
    "Computer Vision",
    "NIT Agartala",
    "Web3",
  ],
};

type PageMeta = {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  twitterCard?: "summary" | "summary_large_image";
  canonical?: string;
};

export const pageMetaData: Record<string, PageMeta> = {
  "/": {
    title: `${item.name} - ${item.title}`,
    description: item.description,
    ogImage: "/assets/satish.webp",
  },

  "/blog": {
    title: `Engineering Notes - ${item.name}`,
    description:
      "Technical notes and articles on embedded systems, Edge AI, and software engineering.",
    ogImage: "/meta/blog.webp",
  },

  "/books": {
    title: `Books - ${item.name}`,
    description: "Books and technical references worth exploring.",
    ogImage: "/meta/books.webp",
  },

  "/designs": {
    title: `Architecture & Systems - ${item.name}`,
    description: "Hardware-software system designs and engineering concepts.",
    ogImage: "/meta/designs.webp",
  },

  "/gears": {
    title: `Gears - Setup & Tools | ${item.name}`,
    description:
      "Hardware, microcontrollers, devices, and software tools I use for engineering.",
    ogImage: "/meta/gears.webp",
  },

  "/movies": {
    title: `Movies - ${item.name}`,
    description: "Films and documentaries I recommend.",
    ogImage: "/meta/movies.webp",
  },

  "/projects": {
    title: `Projects - ${item.name}`,
    description:
      "Explore my embedded systems, Edge AI, machine learning, software, and Web3 engineering projects.",
    ogImage: "/projects/vehicle-health-monitor.png",
  },

  "/resume": {
    title: `Resume - ${item.name}`,
    description:
      "View and download my engineering resume, education, skills, and project experience.",
    ogImage: "/meta/resume.webp",
  },

  "/setup": {
    title: `Setup - Development Environment | ${item.name}`,
    description: "My Linux, embedded, and editor development environment.",
    ogImage: "/meta/setup.webp",
  },

  "/work": {
    title: `Experience & Education - ${item.name}`,
    description:
      "Explore my internships, academic background at NIT Agartala, and engineering achievements.",
    ogImage: "/meta/work.webp",
  },

  "/contact": {
    title: `Contact - ${item.name}`,
    description:
      "Get in touch for Embedded Systems, Edge AI, and software engineering opportunities.",
    ogImage: "/meta/contact.webp",
  },
};

export function getPageMetaData(pathName: string): PageMeta {
  return pageMetaData[pathName] ?? pageMetaData["/"];
}

export function generateMetaData(pathName: string) {
  const pageMeta = getPageMetaData(pathName);

  const canonicalPath = pathName.startsWith("/") ? pathName : `/${pathName}`;

  const canonicalUrl = pageMeta.canonical ?? `${siteUrl}${canonicalPath}`;

  const ogImage = pageMeta.ogImage || siteConfig.ogImage;

  return {
    metadataBase: new URL(siteUrl),

    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords ?? siteConfig.keywords,

    authors: [{ name: siteConfig.author.name }],
    creator: siteConfig.author.name,
    publisher: siteConfig.author.name,

    openGraph: {
      type: "website" as const,
      url: canonicalUrl,
      title: pageMeta.title,
      description: pageMeta.description,
      siteName: siteConfig.title,
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageMeta.title,
        },
      ],
    },

    twitter: {
      card: pageMeta.twitterCard ?? "summary_large_image",
      title: pageMeta.title,
      description: pageMeta.description,
      images: [ogImage],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large" as const,
        "max-snippet": -1,
      },
    },

    alternates: {
      canonical: canonicalUrl,
    },
  };
}
