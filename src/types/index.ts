export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
  category: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  icon: string; // inline SVG path or identifier
  color: string; // accent hex color for the glow/icon
}

export interface SkillCategory {
  title: string;
  icon: string; // category icon (lucide name)
  skills: Skill[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institute: string;
  period: string;
  description: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  url?: string;
  credentialId?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Name of Lucide icon
}

export interface StatCard {
  id: string;
  value: string;
  label: string;
  iconName: string;
}
