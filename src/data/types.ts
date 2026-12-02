import type { Locale } from "@/lib/locale";

export type LocalizedText = Record<Locale, string>;

export type SectionId = "hero" | "about" | "skills" | "projects" | "contact";

export type ProjectCategory =
  | "engineering-software"
  | "ai-web"
  | "reservoir-research";

export interface Milestone {
  id: string;
  kind: "experience" | "education";
  title: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: Record<Locale, string[]>;
  tags: string[];
}

export interface Credential {
  id: string;
  kind: "honor" | "certification";
  title: LocalizedText;
  issuer: LocalizedText;
  date: LocalizedText;
  detail?: LocalizedText;
  url?: string;
}

export interface SkillItem {
  name: string;
  level?: LocalizedText;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  accent: "cyan" | "indigo" | "gold";
  skills: SkillItem[];
}

export interface ProjectLink {
  kind: "github" | "live" | "backend" | "external";
  label: LocalizedText;
  url: string;
}

export interface Project {
  id: string;
  category: ProjectCategory;
  featured?: boolean;
  title: LocalizedText;
  tagline: LocalizedText;
  period: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: Record<Locale, string[]>;
  techStack: string[];
  links: ProjectLink[];
  accent: "cyan" | "indigo" | "gold";
}

export interface ContactChannel {
  id: "email" | "phone" | "linkedin" | "github";
  label: LocalizedText;
  value: string;
  href: string;
  copyable?: boolean;
}

export interface PortfolioContent {
  profile: {
    name: LocalizedText;
    headline: LocalizedText;
    subheadline: LocalizedText;
    location: LocalizedText;
    availability: LocalizedText;
    portraitPath: string;
    email: string;
    phone: string;
    linkedinUrl: string;
    githubUrl: string;
  };
  about: {
    heading: LocalizedText;
    eyebrow: LocalizedText;
    paragraphs: Record<Locale, string[]>;
    learningPathHeading: LocalizedText;
    learningPathBody: LocalizedText;
  };
  milestones: Milestone[];
  credentials: Credential[];
  skillGroups: SkillGroup[];
  projects: Project[];
  contactChannels: ContactChannel[];
}
