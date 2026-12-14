import type { ComponentType, ReactNode, SVGProps } from "react";

export type SvgType = SVGProps<SVGSVGElement>;

export type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export type Skill = {
  name: string;
  icon: ComponentType<{ className?: string }>;
};

export interface NavItem {
  id: number;
  name: string;
  href: string;
  icon?: ComponentType<{ className?: string }>;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string;
  technologies: string[];
  logo?: string;
}
