export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  demoUrl: string;
  githubUrl?: string; 
  category: 'cv' | 'ml' | 'automation' | 'backend';
  imagePlaceholderColor: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: { name: string; icon: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period?: string;
  details?: string;
  icon: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  icon: string;
}
