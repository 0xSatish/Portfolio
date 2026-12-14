import type { ComponentType } from "react";

import {
  Blocks,
  Bot,
  CircuitBoard,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Radio,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";

import { Github } from "@/svgs/technologies/Github";
import { NextJs } from "@/svgs/technologies/NextJs";
import { Python } from "@/svgs/technologies/Python";
import { ReactIcon } from "@/svgs/technologies/ReactIcon";
import { TypeScript } from "@/svgs/technologies/TypeScript";
import type { Skill } from "@/types/common";

export const mySkills: Skill[] = [
  { name: "C", icon: FileCode2 },
  { name: "C++", icon: FileCode2 },
  { name: "Embedded C", icon: Cpu },
  { name: "Embedded Linux", icon: Terminal },
  { name: "Python", icon: Python },
  { name: "RTOS", icon: Cpu },
  { name: "CAN / SocketCAN", icon: Radio },
  { name: "UART / SPI / I2C", icon: CircuitBoard },
  { name: "MQTT", icon: Radio },
  { name: "PyTorch", icon: Bot },
  { name: "ONNX", icon: Layers },
  { name: "Computer Vision", icon: Bot },
  { name: "SLAM / VIO", icon: Layers },
  { name: "FastAPI", icon: Server },
  { name: "Docker", icon: Server },
  { name: "Next.js", icon: NextJs },
  { name: "TypeScript", icon: TypeScript },
  { name: "React", icon: ReactIcon },
  { name: "Solidity", icon: Blocks },
];

export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  icon: ComponentType<{ className?: string }>;
};

export const skillCategories: SkillCategory[] = [
  {
    id: "01",
    title: "01 // Embedded Systems",
    subtitle: "Firmware, microcontrollers, buses, and low-level systems",
    icon: Cpu,
    items: [
      "Embedded C/C++",
      "Arduino / Jetson Nano",
      "GPIO / UART",
      "SPI / I2C",
      "MQTT",
      "Intel 8085/8086 Assembly",
      "Device Drivers",
      "Microcontrollers",
      "IoT Systems",
      "Real-Time Systems",
      "Embedded Firmware",
    ],
  },
  {
    id: "02",
    title: "02 // AI & Machine Learning",
    subtitle: "Predictive modeling, deep learning, and numerical pipelines",
    icon: Bot,
    items: [
      "Machine Learning",
      "PyTorch Core",
      "Scikit-Learn",
      "XGBoost",
      "LightGBM",
      "NumPy",
      "Pandas",
      "Model Evaluation",
      "Hugging Face",
      "OpenAI APIs",
    ],
  },
  {
    id: "03",
    title: "03 // Generative AI & Agent Systems",
    subtitle: "RAG pipelines, orchestration, and vector retrieval",
    icon: Layers,
    items: [
      "AI Engineering",
      "Generative AI",
      "LLM Integration",
      "RAG Systems",
      "Agentic AI",
      "Multi-Agent Systems",
      "LangChain",
      "LangGraph",
      "Vector Databases",
      "Prompt Engineering",
    ],
  },
  {
    id: "04",
    title: "04 // Web3 & Smart Contracts",
    subtitle: "On-chain contracts, prediction markets, and EVM tooling",
    icon: Blocks,
    items: [
      "Solidity",
      "Smart Contracts",
      "Foundry",
      "Blockchain Development",
      "Testnet Development",
      "Base / Pharos Networks",
      "Web3 Libraries",
      "EVM Reputation",
      "Wagmi Hooks",
      "Viem Clients",
      "Prediction Markets",
    ],
  },
  {
    id: "05",
    title: "05 // Backend & APIs",
    subtitle: "Systems languages, API services, and real-time streams",
    icon: Server,
    items: [
      "Python",
      "C",
      "C++",
      "FastAPI",
      "Django",
      "REST APIs",
      "WebSockets",
      "API Integration",
      "System Design",
    ],
  },
  {
    id: "06",
    title: "06 // Frontend Engineering",
    subtitle: "Interactive interfaces and telemetry dashboards",
    icon: FileCode2,
    items: ["JavaScript", "Next.js", "React.js", "Tailwind CSS", "HTML / CSS"],
  },
  {
    id: "07",
    title: "07 // DevOps & Infrastructure",
    subtitle: "Containers, Linux environments, and source control",
    icon: Terminal,
    items: ["Docker", "Linux", "Git & GitHub"],
  },
  {
    id: "08",
    title: "08 // Tools & Platforms",
    subtitle: "Deployment, cloud storage, and simulation platforms",
    icon: Wrench,
    items: ["Vercel", "GitHub Pipelines", "Firebase", "MATLAB", "Ansys HFSS"],
  },
];

import {
  ArduinoLogo,
  CMakeLogo,
  ClaudeCodeLogo,
  CursorLogo,
  DockerLogo,
  FastApiToolLogo,
  FoundryLogo,
  GccLogo,
  GitLogo,
  HfssLogo,
  JupyterLogo,
  LinuxLogo,
  MatlabLogo,
  MqttLogo,
  OpenCvToolLogo,
  PostgresToolLogo,
  PostmanLogo,
  PyTorchLogo,
  QdrantToolLogo,
  VSCodeLogo,
} from "@/components/home/ToolLogos";

export type ToolType = {
  name: string;
  icon: ComponentType<{ className?: string }>;
};

export const tools: ToolType[] = [
  { name: "Claude Code", icon: ClaudeCodeLogo },
  { name: "VS Code", icon: VSCodeLogo },
  { name: "Cursor", icon: CursorLogo },
  { name: "Linux", icon: LinuxLogo },
  { name: "Arduino", icon: ArduinoLogo },
  { name: "MQTT", icon: MqttLogo },
  { name: "CMake", icon: CMakeLogo },
  { name: "GCC / GDB", icon: GccLogo },
  { name: "Docker", icon: DockerLogo },
  { name: "Git", icon: GitLogo },
  { name: "PyTorch", icon: PyTorchLogo },
  { name: "OpenCV", icon: OpenCvToolLogo },
  { name: "FastAPI", icon: FastApiToolLogo },
  { name: "Qdrant", icon: QdrantToolLogo },
  { name: "PostgreSQL", icon: PostgresToolLogo },
  { name: "Jupyter", icon: JupyterLogo },
  { name: "MATLAB", icon: MatlabLogo },
  { name: "Ansys HFSS", icon: HfssLogo },
  { name: "Foundry", icon: FoundryLogo },
  { name: "Postman", icon: PostmanLogo },
];

export const toolIcons = {
  Database,
  GitBranch,
  Github,
  Wrench,
};
