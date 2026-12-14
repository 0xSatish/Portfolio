import { CSS } from "@/svgs/technologies/CSS";
import { ExpressJs } from "@/svgs/technologies/ExpressJs";
import { Figma } from "@/svgs/technologies/Figma";
import { Github } from "@/svgs/technologies/Github";
import { HTML } from "@/svgs/technologies/Html";
import { Java } from "@/svgs/technologies/Java";
import { JavaScript } from "@/svgs/technologies/JavaScript";
import { Motion } from "@/svgs/technologies/Motion";
import { NextJs } from "@/svgs/technologies/NextJs";
import { NodeJs } from "@/svgs/technologies/NodeJs";
import { Postman } from "@/svgs/technologies/PostMan";
import { Prisma } from "@/svgs/technologies/Prisma";
import { PostgreSQL } from "@/svgs/technologies/PSQL";
import { Python } from "@/svgs/technologies/Python";
import { ReactIcon } from "@/svgs/technologies/ReactIcon";
import { Shadcn } from "@/svgs/technologies/Shadcn";
import { TailwindCss } from "@/svgs/technologies/TailwindCss";
import {
  AndroidLogo,
  ArduPilotLogo,
  ArduinoLogo,
  BaseLogo,
  CLogo,
  CMakeLogo,
  CanBusLogo,
  CppLogo,
  DockerLogo,
  ElectronLogo,
  EmbeddedCLogo,
  EmbeddedCppLogo,
  EmbeddedLinuxLogo,
  FastApiLogo,
  FirebaseLogo,
  FoundryLogo,
  GitLogo,
  LangChainLogo,
  LightGbmLogo,
  MavLinkLogo,
  MdxLogo,
  ModalLogo,
  NlpLogo,
  NumPyLogo,
  OllamaLogo,
  OnnxLogo,
  OpenCascadeLogo,
  OpenCvLogo,
  QdrantLogo,
  ScikitLearnLogo,
  SolanaLogo,
  SolidityLogo,
  SupabaseLogo,
  ThreeJsLogo,
  Web3Logo,
  XgBoostLogo,
} from "@/svgs/technologies/TechLogos";
import { TypeScript } from "@/svgs/technologies/TypeScript";
import type { StacksProps } from "@/types/projects";

export const technologies: StacksProps[] = [
  { name: "C", Icon: <CLogo /> },
  { name: "C++", Icon: <CppLogo /> },
  { name: "Embedded C", Icon: <EmbeddedCLogo /> },
  { name: "Embedded C++", Icon: <EmbeddedCppLogo /> },
  { name: "Embedded Linux", Icon: <EmbeddedLinuxLogo /> },
  { name: "Arduino", Icon: <ArduinoLogo /> },
  { name: "SocketCAN", Icon: <CanBusLogo /> },
  { name: "CAN Bus", Icon: <CanBusLogo /> },
  { name: "MAVLink", Icon: <MavLinkLogo /> },
  { name: "ArduPilot", Icon: <ArduPilotLogo /> },
  { name: "ONNX", Icon: <OnnxLogo /> },
  { name: "OpenCV", Icon: <OpenCvLogo /> },
  { name: "FastAPI", Icon: <FastApiLogo /> },
  { name: "LangChain", Icon: <LangChainLogo /> },
  { name: "Qdrant", Icon: <QdrantLogo /> },
  { name: "Ollama", Icon: <OllamaLogo /> },
  { name: "XGBoost", Icon: <XgBoostLogo /> },
  { name: "LightGBM", Icon: <LightGbmLogo /> },
  { name: "Scikit-Learn", Icon: <ScikitLearnLogo /> },
  { name: "NumPy", Icon: <NumPyLogo /> },
  { name: "NLP", Icon: <NlpLogo /> },
  { name: "CMake", Icon: <CMakeLogo /> },
  { name: "Docker", Icon: <DockerLogo /> },
  { name: "Electron", Icon: <ElectronLogo /> },
  { name: "Android", Icon: <AndroidLogo /> },
  { name: "Firebase", Icon: <FirebaseLogo /> },
  { name: "Solidity", Icon: <SolidityLogo /> },
  { name: "Foundry", Icon: <FoundryLogo /> },
  { name: "Web3", Icon: <Web3Logo /> },
  { name: "Base", Icon: <BaseLogo /> },
  { name: "Solana", Icon: <SolanaLogo /> },
  { name: "Three.js", Icon: <ThreeJsLogo /> },
  { name: "OpenCASCADE", Icon: <OpenCascadeLogo /> },
  { name: "Modal", Icon: <ModalLogo /> },
  { name: "Supabase", Icon: <SupabaseLogo /> },
  { name: "MDX", Icon: <MdxLogo /> },
  { name: "Git", Icon: <GitLogo /> },
  { name: "CSS", Icon: <CSS /> },
  { name: "Express.js", Icon: <ExpressJs /> },
  { name: "Figma", Icon: <Figma /> },
  { name: "GitHub", Icon: <Github /> },
  { name: "HTML", Icon: <HTML /> },
  { name: "Java", Icon: <Java /> },
  { name: "JavaScript", Icon: <JavaScript /> },
  { name: "Motion", Icon: <Motion /> },
  { name: "Next.js", Icon: <NextJs /> },
  { name: "Node.js", Icon: <NodeJs /> },
  { name: "Postman", Icon: <Postman /> },
  { name: "Prisma", Icon: <Prisma /> },
  { name: "PostgreSQL", Icon: <PostgreSQL /> },
  { name: "Python", Icon: <Python /> },
  { name: "React", Icon: <ReactIcon /> },
  { name: "Shadcn UI", Icon: <Shadcn /> },
  { name: "Tailwind CSS", Icon: <TailwindCss /> },
  { name: "TypeScript", Icon: <TypeScript /> },
];

export function getStacks(names: string[]): StacksProps[] {
  return names.flatMap((name) => {
    const technology = technologies.find(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );

    return technology ? [technology] : [];
  });
}
