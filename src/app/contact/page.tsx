import type { Metadata } from "next";

import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/common/ContactForm";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { heroConfig } from "@/config/hero";
import { generateContentMetadata } from "@/lib/stats/seo";

export function generateMetadata(): Metadata {
  return generateContentMetadata({
    title: "Contact - Nagalla Satish",
    description:
      "Get in touch with Nagalla Satish for Embedded Systems, Edge AI, and software engineering opportunities.",
    image: "/meta/contact.webp",
    path: "/contact",
    type: "website",
  });
}

export default function Page() {
  return (
    <Container className="mt-5 px-4 md:px-6 lg:px-0">
      <Reveal>
        <Heading as="h1">Contact</Heading>
        <SubHeading>
          Reach out for Embedded Systems, Edge AI, or engineering
          collaborations.
        </SubHeading>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <a
            href={`mailto:${heroConfig.email}`}
            className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50/50 p-4 text-sm transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900/40 dark:hover:bg-neutral-900"
          >
            <Mail className="size-4 shrink-0 text-neutral-500" />
            <span className="truncate">{heroConfig.email}</span>
          </a>
          <a
            href={`tel:${heroConfig.phone}`}
            className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50/50 p-4 text-sm transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900/40 dark:hover:bg-neutral-900"
          >
            <Phone className="size-4 shrink-0 text-neutral-500" />
            <span>{heroConfig.phone}</span>
          </a>
          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50/50 p-4 text-sm dark:border-neutral-800 dark:bg-neutral-900/40">
            <MapPin className="size-4 shrink-0 text-neutral-500" />
            <span>{heroConfig.location}</span>
          </div>
        </div>

        <Separator className="my-5 mt-8" />
      </Reveal>

      <Reveal delay={0.1}>
        <ContactForm />
      </Reveal>
    </Container>
  );
}
