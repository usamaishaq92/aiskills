
export interface Skill {
  name: string;
  category: 'Core AI' | 'Tools' | 'Frameworks';
  level: number;
  icon: string;
}

export type ProjectCategory = 'generative' | 'agentic';

export interface Project {
  id: string;
  category: ProjectCategory;
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  videoUrl?: string; // For Generative AI projects
  implementation?: string; // For Agentic AI projects
}
