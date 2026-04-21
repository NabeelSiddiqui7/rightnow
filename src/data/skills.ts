import type { SkillCategory } from '../types'

export const skills: SkillCategory[] = [
  {
    name: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Java', 'Python', 'SQL', 'HTML', 'CSS'],
  },
  {
    name: 'Frontend',
    skills: ['React', 'Vite', 'Webpack', 'Tailwind', 'D3', 'Electron'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express', 'Spring Boot', 'PostgreSQL'],
  },
  {
    name: 'Tools & Infra',
    skills: ['Git', 'Cloudflare Workers', 'Hono', 'Wrangler'],
  },
]