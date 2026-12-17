import {
  Braces,
  Code2,
  Database,
  FileCode2,
  Figma as FigmaIcon,
  GitBranch,
  Github,
  Globe,
  Laptop,
  Server,
  Terminal,
} from "lucide-react";

interface SkillIconProps {
  name: string;
}

/**
 * Renders a recognizable colored icon badge for each skill pill.
 */
export function SkillIcon({ name }: SkillIconProps) {
  const key = name.toLowerCase();

  if (key === "python") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(37, 99, 235, 0.12)", color: "#1d4ed8" }}>
        <Terminal size={16} />
      </span>
    );
  }
  if (key === "c") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(16, 52, 140, 0.12)", color: "#10348c" }}>
        <Braces size={16} />
      </span>
    );
  }
  if (key === "javascript") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(234, 179, 8, 0.18)", color: "#b45309" }}>
        <FileCode2 size={16} />
      </span>
    );
  }
  if (key === "html") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(234, 88, 12, 0.14)", color: "#c2410c" }}>
        <Code2 size={16} />
      </span>
    );
  }
  if (key === "css") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(37, 99, 235, 0.14)", color: "#2563eb" }}>
        <Globe size={16} />
      </span>
    );
  }
  if (key === "django" || key === "django rest framework") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(21, 128, 61, 0.14)", color: "#15803d" }}>
        <Server size={16} />
      </span>
    );
  }
  if (key === "next.js") {
    return (
      <span className="skill-badge-icon" style={{ background: "var(--pill-bg)", color: "var(--navy)" }}>
        <Globe size={16} />
      </span>
    );
  }
  if (key === "mysql") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(2, 132, 199, 0.14)", color: "#0369a1" }}>
        <Database size={16} />
      </span>
    );
  }
  if (key === "postgresql") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(30, 64, 175, 0.14)", color: "#1e40af" }}>
        <Database size={16} />
      </span>
    );
  }
  if (key === "git") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(239, 68, 68, 0.12)", color: "#dc2626" }}>
        <GitBranch size={16} />
      </span>
    );
  }
  if (key === "github") {
    return (
      <span className="skill-badge-icon" style={{ background: "var(--pill-bg)", color: "var(--text)" }}>
        <Github size={16} />
      </span>
    );
  }
  if (key === "vs code") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(37, 99, 235, 0.14)", color: "#2563eb" }}>
        <Laptop size={16} />
      </span>
    );
  }
  if (key === "figma") {
    return (
      <span className="skill-badge-icon" style={{ background: "rgba(14, 165, 233, 0.14)", color: "#0284c7" }}>
        <FigmaIcon size={16} />
      </span>
    );
  }

  return (
    <span className="skill-badge-icon" style={{ background: "rgba(37, 99, 235, 0.12)", color: "#2563eb" }}>
      <Code2 size={16} />
    </span>
  );
}
