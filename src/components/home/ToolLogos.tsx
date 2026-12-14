import type { SVGProps } from "react";

type LogoProps = SVGProps<SVGSVGElement>;

export function ClaudeCodeLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#D97757" fillOpacity="0.16" stroke="#D97757" strokeWidth="1.5" />
      <path d="M12 6.2L13.4 10.6L17.8 12L13.4 13.4L12 17.8L10.6 13.4L6.2 12L10.6 10.6L12 6.2Z" fill="#D97757" />
      <path d="M16.8 6.5L17.3 8L18.8 8.5L17.3 9L16.8 10.5L16.3 9L14.8 8.5L16.3 8L16.8 6.5Z" fill="#F4A286" />
    </svg>
  );
}

export function VSCodeLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M17.5 2.5L21 4.2V19.8L17.5 21.5L9.2 13.9L5.1 17L3 15.8L7.2 12L3 8.2L5.1 7L9.2 10.1L17.5 2.5Z" fill="#007ACC" />
      <path d="M17.5 6.4L12 12L17.5 17.6V6.4Z" fill="#0A0A0A" fillOpacity="0.45" />
    </svg>
  );
}

export function CursorLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z" fill="#18181B" stroke="#E4E4E7" strokeWidth="1.5" />
      <path d="M12 2.5L20.5 7.4L12 12.2L3.5 7.4L12 2.5Z" fill="#F4F4F5" fillOpacity="0.9" />
      <path d="M12 12.2V21.5L20.5 16.6V7.4L12 12.2Z" fill="#71717A" fillOpacity="0.6" />
    </svg>
  );
}

export function LinuxLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="2.5" y="3.5" width="19" height="17" rx="3" fill="#18181B" stroke="#F59E0B" strokeWidth="1.5" />
      <path d="M6.5 9L10 12L6.5 15" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 15H17.5" stroke="#E4E4E7" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ArduinoLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M7.5 16.5C5.01 16.5 3 14.49 3 12C3 9.51 5.01 7.5 7.5 7.5C9.5 7.5 10.9 9 12 12C13.1 15 14.5 16.5 16.5 16.5C18.99 16.5 21 14.49 21 12C21 9.51 18.99 7.5 16.5 7.5C14.5 7.5 13.1 9 12 12C10.9 15 9.5 16.5 7.5 16.5Z"
        stroke="#00979D"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M6 12H9" stroke="#00979D" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M15 12H18M16.5 10.5V13.5" stroke="#00979D" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CMakeLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M12 3L3.5 20L12.6 13.6L12 3Z" fill="#064F8C" />
      <path d="M12 3L20.5 20L13.3 16.8L12 3Z" fill="#DA2228" />
      <path d="M3.5 20H20.5L12.6 13.6L3.5 20Z" fill="#1FA14A" />
    </svg>
  );
}

export function DockerLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="4" y="10" width="3" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="8" y="10" width="3" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="12" y="10" width="3" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="8" y="6.6" width="3" height="2.6" rx="0.4" fill="#2496ED" />
      <rect x="12" y="6.6" width="3" height="2.6" rx="0.4" fill="#2496ED" />
      <path
        d="M2.5 13.8H18.5C19.6 13.8 20.6 13 21 11.9C21.8 12.2 22.3 13 22 14.1C21 17.5 17.6 19.5 12.2 19.5C6.4 19.5 2.5 17 2.5 13.8Z"
        fill="#2496ED"
      />
    </svg>
  );
}

export function MatlabLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M3 14.5L7.5 11.8L11.2 13.5L15.6 5.5L21 16.2L15.8 18.5L12.2 15.8L8.4 18.2L3 14.5Z" fill="#E16737" />
      <path d="M3 14.5L7.5 11.8L11.2 13.5L8.4 18.2L3 14.5Z" fill="#2B7BB9" />
    </svg>
  );
}

export function HfssLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="2.2" fill="#FFB71B" />
      <path d="M7.8 7.8C5.5 10.1 5.5 13.9 7.8 16.2" stroke="#FFB71B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16.2 7.8C18.5 10.1 18.5 13.9 16.2 16.2" stroke="#FFB71B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4.8 4.8C1.5 8.8 1.5 15.2 4.8 19.2" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19.2 4.8C22.5 8.8 22.5 15.2 19.2 19.2" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function JupyterLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <ellipse cx="12" cy="12" rx="8.5" ry="4" transform="rotate(-18 12 12)" stroke="#F37626" strokeWidth="1.8" />
      <circle cx="17.5" cy="5.5" r="1.5" fill="#767677" />
      <circle cx="6.2" cy="17.8" r="1.3" fill="#9E9E9E" />
      <circle cx="16.5" cy="18.2" r="1.1" fill="#F37626" />
    </svg>
  );
}

export function FoundryLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M4 8.5H20L17.8 12H14.5V16.5H9.5V12H6.2L4 8.5Z" fill="#E4E4E7" />
      <path d="M7.5 18.5H16.5" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 4.5V7" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function GitLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
      <path d="M9.5 9.5L14.5 14.5M12 7V15.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="7.5" r="1.3" fill="#FFFFFF" />
      <circle cx="12" cy="15.5" r="1.3" fill="#FFFFFF" />
      <circle cx="14.8" cy="14.5" r="1.3" fill="#FFFFFF" />
    </svg>
  );
}

export function PostmanLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
      <path d="M15.8 8.2L9.2 14.8M15.8 8.2L14 13.5M15.8 8.2L10.5 10" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MqttLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#660066" />
      <circle cx="7" cy="17" r="1.5" fill="#FFFFFF" />
      <path d="M7 12.5A4.5 4.5 0 0 1 11.5 17" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 8.5A8.5 8.5 0 0 1 15.5 17" stroke="#E9D5FF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 5A12 12 0 0 1 19 17" stroke="#C084FC" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PyTorchLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M16.9 7.1A7 7 0 1 1 7.1 7.1L12 2.2V5.4L9.4 8A3.8 3.8 0 1 0 14.6 8L16.9 7.1Z"
        fill="#EE4C2C"
      />
      <circle cx="15.2" cy="5.8" r="1.3" fill="#EE4C2C" />
    </svg>
  );
}

export function FastApiToolLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.5" fill="#009688" />
      <path d="M13 5.5L7.5 13H12L11 18.5L16.5 11H12L13 5.5Z" fill="#FFFFFF" />
    </svg>
  );
}

export function OpenCvToolLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M14.2 5.2A3.6 3.6 0 1 0 9.8 5.2" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M5.5 13A3.6 3.6 0 1 0 9.2 16.7" stroke="#22C55E" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14.8 16.7A3.6 3.6 0 1 0 18.5 13" stroke="#3B82F6" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function GccLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
      <path d="M9.5 8.5A3.8 3.8 0 1 0 9.5 15.5H10.5V12.5H8.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.5 9.2A3.2 3.2 0 1 0 16.5 14.8" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function QdrantToolLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M12 2.5L20 7.1V16.4L12 21L4 16.4V7.1L12 2.5Z" fill="#DC244C" fillOpacity="0.2" stroke="#DC244C" strokeWidth="1.8" />
      <path d="M12 6.8L16.5 9.4V14.6L12 17.2L7.5 14.6V9.4L12 6.8Z" fill="#DC244C" />
      <path d="M14.5 14.8L19.5 18.2" stroke="#FF4D6D" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function PostgresToolLogo({ className = "size-5", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 3.5C7.8 3.5 5 6.2 5 10.2C5 13.5 7 16 9.5 17.2V20.5L12 19L14.5 20.5V17.2C17 16 19 13.5 19 10.2C19 6.2 16.2 3.5 12 3.5Z"
        fill="#336791"
      />
      <circle cx="9.5" cy="9.5" r="1.1" fill="#FFFFFF" />
      <circle cx="14.5" cy="9.5" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}
