export interface Skill {
  name: string;
  level: number;
  icon: string;
  years: number;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  status: string;
  stars: number;
  forks: number;
  description: string;
  image: string;
  tags: string[];
  demoUrl: string;
  codeUrl: string;
}

export interface Company {
  id: string;
  company: string;
  role: string;
  period: string;
  logo: string;
  website: string;
  projects: string[];
  technologies: string[];
}
