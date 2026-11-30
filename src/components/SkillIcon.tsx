import {
  Accessibility, Bot, Braces, Cable, ClipboardCheck, Cloud, Code2,
  Database, FileCode2, FileText, FlaskConical, GitMerge, Layers3,
  ListChecks, MessageSquareCode, Monitor, PackagePlus, Repeat2, Server,
  Workflow, Wrench, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Accessibility, Bot, Braces, Cable, ClipboardCheck, Cloud, Code2,
  Database, FileCode2, FileText, FlaskConical, GitMerge, Layers3,
  ListChecks, MessageSquareCode, Monitor, PackagePlus, Repeat2, Server,
  Workflow, Wrench,
};

const skillLogos = new Set([
  "c", "claude", "css3", "docker", "express", "figma", "flask", "git",
  "githubactions", "githubcopilot", "html5", "java", "javascript", "jenkins",
  "mongodb", "mongoose", "mysql", "nodejs", "postgresql", "python", "rails",
  "react", "sequelize", "typescript",
]);
const issuerLogos = new Set(["aws", "openai"]);

export default function SkillIcon({ iconName, className = "h-3.5 w-3.5" }: {
  iconName?: string;
  className?: string;
}) {
  const asset = skillLogos.has(iconName) ? `/skills/${iconName}.svg`
    : issuerLogos.has(iconName) ? `/issuers/${iconName}.svg`
    : undefined;
  const Icon = icons[iconName] ?? Code2;

  return asset
    ? <img src={asset} alt="" className={`${className} shrink-0 object-contain`} />
    : <Icon aria-hidden="true" className={`${className} shrink-0`} />;
}
