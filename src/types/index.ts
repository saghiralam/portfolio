export type SocialPlatform = 'github' | 'linkedin' | 'twitter' | 'email';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  /** Text shown next to the icon in the Contact section, e.g. "github.com/you". */
  handle: string;
}

export interface NavLink {
  id: string;
  label: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Project {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  company: string;
  companyUrl?: string;
  role: string;
  /** ISO-ish dates used for <time dateTime>, e.g. "2023-04". Use "present" for current roles. */
  start: string;
  end: string;
  location?: string;
  achievements: string[];
}

export interface Education {
  degree: string;
  school: string;
  start: string;
  end: string;
  note?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface OpenSourceContribution {
  repo: string;
  url: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  url: string;
  readingTime: string;
}
