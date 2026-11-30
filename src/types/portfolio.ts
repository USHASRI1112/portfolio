// Shapes of the JSON files in src/data. Fields marked `?` are optional.

export type AppId =
  | "experience"
  | "projects"
  | "skills"
  | "certifications"
  | "lab"
  | "contact";

export type Widget = { label: string; value: string; detail: string };

export interface Profile {
  name: string;
  photoUrl?: string;
  title: string;
  tagline: string;
  about: string[];
  interests: string[];
  headline: string;
  primaryStack: string[];
  location: string;
  timezone: string;
  timezoneLabel: string;
  statusTagline: string;
  resumeUrl: string;
  logo: string;
  osName: string;
  version: string;
  bootLines: string[];
  widgets: Widget[];
  seo: { title: string; description: string };
  footer: { builtWith: string; year: number };
}

export interface ArchitectureLayer {
  label: string;
  items: string[];
}

export interface ArchitectureGraph {
  nodes: { id: string; label: string; members?: string[] }[];
  edges: { source: string; target: string; label?: string }[];
}

export interface Project {
  id: string;
  logo?: string;
  title: string;
  techStack?: string[];
  techStackGroups?: { layer: string; technologies: string[] }[];
  shortDescription: string;
  overview: string;
  workstreams?: {
    id: string;
    title: string;
    details: string[];
    subsections?: { id: string; title: string; details: string[] }[];
  }[];
  keyFeatures?: string[];
  technicalDecisions?: string[];
  challengesAndSolutions?: string[];
  outcome?: string[];
  scaleImpact?: string[];
  scaleMetrics?: { label: string; value: string }[];
  type: "professional" | "freelance" | "client" | "academic";
  github?: string;
  githubRepos?: { label: string; url: string }[];
  demo?: string;
  period?: string;
  hasDemoAvailable: boolean;
  hasSourceCode: boolean;
  // Optional case-study extras
  featured?: boolean;
  fullWidth?: boolean;
  architecture?: ArchitectureLayer[] | ArchitectureGraph;
  classDiagram?: ArchitectureGraph;
}

export interface Skill {
  name: string;
  iconName?: string;
  details?: string[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: Skill[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  group?: string;
  issuerLogo?: string;
  date: string;
  expirationDate?: string;
  credentialId?: string;
  description?: string;
  skills: string[];
  credlyUrl?: string;
  credentialUrl?: string;
}

export interface Experience {
  id: string;
  logo?: string;
  title: string;
  company: string;
  companyUrl?: string;
  type: string;
  period: string;
  location?: string;
  description: string[];
  highlights?: { title: string; detail: string; projectId?: string }[];
  techStack?: string[];
}

export interface Education {
  id: string;
  logo?: string;
  degree: string;
  institution: string;
  institutionUrl?: string;
  period: string;
  grade?: string;
}

export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
  iconName: string;
}

// ProblemLab (src/data/lab.json)

export interface DiagramPanel {
  title: string;
  tone: "good" | "bad" | "neutral";
  rows: string[][]; // one array per step, one string per lane ("" = nothing happens)
  outcome?: string;
}

export interface TimelineDiagram {
  lanes: string[];
  panels: DiagramPanel[];
}

export interface LabChallenge {
  id: string;
  number: string;
  title: string;
  project?: string;
  projectId?: string; // links to /projects/<projectId>
  tags: string[];
  status?: string;
  draft?: boolean;
  problem: string;
  whyHard?: string;
  approach: string[];
  implementation?: string;
  code?: string;
  result?: string;
  learned?: string;
  diagram?: TimelineDiagram;
}

export interface DsaProblem {
  title: string;
  link?: string;
  difficulty: "Easy" | "Medium" | "Hard";
  pattern: string;
  trick: string;
  firstAttempt?: string;
  improved?: string;
  time: string;
  space: string;
  recognise?: string;
  draft?: boolean;
}

export interface AiExperiment {
  id: string;
  title: string;
  summary: string;
  status?: string;
  draft?: boolean;
  techStack: string[];
  problem?: string;
  pipeline?: ArchitectureLayer[];
  howAiIsUsed?: string[];
  evaluation?: string;
  limitations?: string[];
  learnings?: string[];
  github?: string;
  demo?: string;
}

export interface Lab {
  challenges: LabChallenge[];
  dsa: { profileUrl?: string; currentlyLearning: string[]; problems: DsaProblem[] };
  ai: AiExperiment[];
}
