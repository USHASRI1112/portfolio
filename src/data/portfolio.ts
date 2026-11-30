import profileJson from "@/data/profile.json";
import experienceJson from "@/data/experience.json";
import educationJson from "@/data/education.json";
import projectsJson from "@/data/projects.json";
import skillsJson from "@/data/skills.json";
import certificationsJson from "@/data/certifications.json";
import contactJson from "@/data/contact.json";
import labJson from "@/data/lab.json";
import type {
  Certification,
  ContactLink,
  Education,
  Experience,
  Lab,
  Profile,
  Project,
  SkillCategory,
} from "@/types/portfolio";

// All portfolio content lives in src/data/*.json.
export const profile = profileJson as Profile;
export const experiences = experienceJson as Experience[];
export const education = educationJson as Education[];
export const projects = projectsJson as Project[]; // shown in file order
export const skillCategories = skillsJson as SkillCategory[];
export const certifications = certificationsJson as Certification[];
export const contactLinks = contactJson as ContactLink[];

// Production builds omit draft Lab entries before bundling the JSON.
const lab = labJson as Lab;
export const labChallenges = lab.challenges;
export const dsa = lab.dsa;
export const aiExperiments = lab.ai;

export const getProject = (id: string) => projects.find((p) => p.id === id);
export const projectCategory = (project: Project) => project.type === "client" ? "freelance" : project.type;
export const getLabEntry = (id: string) =>
  labChallenges.find((c) => c.id === id) ?? aiExperiments.find((a) => a.id === id);

export function sourceLinks(project: Project) {
  if (!project.hasSourceCode) return [];
  if (project.githubRepos?.length) return project.githubRepos;
  return project.github ? [{ label: "Source code", url: project.github }] : [];
}
export const demoUrl = (p: Project) => (p.hasDemoAvailable && p.demo ? p.demo : undefined);
