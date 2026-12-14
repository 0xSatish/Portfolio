import { CircleUserRound, ScrollText } from "lucide-react";

import { Experience } from "@/svgs/essentials/Experience";
import { Home } from "@/svgs/essentials/Home";
import { Project } from "@/svgs/essentials/Project";
import { Github } from "@/svgs/socials/Github";
import { LinkedIn } from "@/svgs/socials/LinkedIn";

export const navItems = [
  { id: 1, name: "Home", icon: Home, value: "/" },
  { id: 2, name: "Projects", icon: Project, value: "/projects" },
  { id: 3, name: "Experience", icon: Experience, value: "/work" },
  { id: 4, name: "Resume", icon: ScrollText, value: "/resume" },
  { id: 5, name: "Contact", icon: CircleUserRound, value: "/contact" },
];

export const navSocialLinks = [
  {
    id: 1,
    name: "Github",
    icon: Github,
    value: "https://github.com/0xSatish",
  },
  {
    id: 2,
    name: "LinkedIn",
    icon: LinkedIn,
    value: "https://www.linkedin.com/in/nagallasatish/",
  },
];

export const setupConfig = [
  {
    title: "Gears",
    href: "/gears",
    description:
      "Hardware benches, microcontrollers, Embedded Linux, and engineering tools.",
  },
];

export const personalConfig = [
  {
    title: "Engineering Experience",
    href: "/work",
    description:
      "Edgenthic Labs, TechnoHacks EduTech, NIT Agartala, and verified awards.",
  },
  {
    title: "Resume & CV",
    href: "/resume",
    description:
      "View and download my full Embedded Systems & Edge AI engineering resume.",
  },
];

export const footerLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/work" },
  { name: "Resume", href: "/resume" },
  { name: "Gears", href: "/gears" },
  { name: "Contact", href: "/contact" },
];

export const contactConfig = {
  title: "Contact",
  desc: "Reach out at satishnagalla0@gmail.com or +91-6302394400, or send a message below.",
  from: {
    labels: {
      name: "Name",
      email: "Email",
      phone: "Phone Number",
      message: "Message",
    },
    placeholders: {
      name: "Your name",
      email: "your.email@example.com",
      phone: "+91 98765 43210",
      message: "Tell me about your engineering role or project...",
    },
    submitButton: "Send Message",
    succesMessage: "Thanks for your message! I'll get back to you soon.",
    errorMessage: "Something went wrong. Please try again",
  },
};
