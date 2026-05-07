// ============================================================
// types.ts — Shared TypeScript interfaces and types
// ============================================================

export interface Project {
  id: number;
  title: string;
  category: "web" | "app" | "ui" | "all";
  description: string;
  longDescription: string;
  techStack: string[];
  imgurl: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  icon: string;
  level: string;
  percentage: number;
  category: "frontend" | "backend" | "tools";
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  type: "work" | "education";
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<ContactForm>;
}

export type Theme = "light" | "dark";
export type ProjectFilter = "all" | "web" | "app" | "ui";
