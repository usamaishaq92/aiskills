
import { Project, Skill } from './types';

export const SKILLS: Skill[] = [
  { name: 'Large Language Models (LLMs)', category: 'Core AI', level: 95, icon: 'fa-brain' },
  { name: 'Computer Vision', category: 'Core AI', level: 85, icon: 'fa-eye' },
  { name: 'Natural Language Processing', category: 'Core AI', level: 90, icon: 'fa-language' },
  { name: 'Reinforcement Learning', category: 'Core AI', level: 75, icon: 'fa-robot' },
  { name: 'PyTorch', category: 'Frameworks', level: 92, icon: 'fa-fire' },
  { name: 'TensorFlow', category: 'Frameworks', level: 80, icon: 'fa-microchip' },
  { name: 'Gemini API', category: 'Tools', level: 98, icon: 'fa-bolt' },
  { name: 'LangChain', category: 'Tools', level: 88, icon: 'fa-link' },
  { name: 'FastAPI / Python', category: 'Tools', level: 94, icon: 'fa-code' },
];

export const PROJECTS: Project[] = [
  // Generative AI Projects
  {
    id: 'g1',
    category: 'generative',
    title: 'Text-to-Video Diffusion Engine',
    description: 'A high-fidelity video generation pipeline leveraging transformer-based diffusion models.',
    tags: ['Diffusion', 'Veo', 'PyTorch'],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
  },
  {
    id: 'g2',
    category: 'generative',
    title: 'Creative Asset Generator',
    description: 'Real-time multi-modal generation for gaming assets including textures and 3D meshes.',
    tags: ['GANs', 'Stable Diffusion', 'React'],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
  },
  // Agentic AI Projects
  {
    id: 'a1',
    category: 'agentic',
    title: 'Autonomous Research Swarm',
    description: 'A multi-agent system that autonomously browses the web, synthesizes papers, and produces literature reviews.',
    implementation: 'Built using LangGraph and CrewAI. Implements a cyclical reasoning loop where agents verify each other\'s sources using search grounding tools.',
    tags: ['LangGraph', 'Agentic Workflow', 'Python'],
    imageUrl: 'https://picsum.photos/seed/agent1/800/600',
  },
  {
    id: 'a2',
    category: 'agentic',
    title: 'Self-Healing DevOps Bot',
    description: 'An AI agent capable of monitoring Kubernetes clusters and autonomously writing/applying patches for configuration drifts.',
    implementation: 'Utilizes a Tool-Use (Function Calling) architecture with restricted execution environments (Docker) to validate fixes before deployment.',
    tags: ['Kubernetes', 'Tool-Use', 'Gemini Pro'],
    imageUrl: 'https://picsum.photos/seed/agent2/800/600',
  },
];
