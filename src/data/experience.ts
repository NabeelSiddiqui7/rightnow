import type { Job } from '../types'

export const experience: Job[] = [
  {
    title: 'Full Stack Engineer',
    company: 'IBM Watsonx',
    location: 'Markham, ON',
    period: 'Sept 2023 – Present',
    bullets: [
      'Sole owner of a React/Node.js Asset Browser component embedded across 15+ enterprise applications — shipped 100+ production features.',
      'Migrated 10,000+ line React codebase from Webpack to Vite, cutting build times by over 60%.',
      'Designed and shipped a production macOS desktop application with Electron Forge.',
      'Drove platform-wide accessibility overhaul across 8 production services, achieving 100% WCAG compliance.',
      'Orchestrated React component library major version upgrade across 12 engineering teams with zero production regressions.',
    ],
  },
  {
    title: 'Front End Lead',
    company: 'LobbyIQ',
    location: 'London, ON',
    period: 'Oct 2022 – May 2023',
    bullets: [
      'Led frontend engineering for a 5-person team, establishing React architecture standards and code review processes.',
      'Engineered 9 interactive financial visualizations using React, D3, and Recharts.',
      'Cut dashboard load time from 10s to under 2s (80% improvement) via query optimization and lazy loading.',
    ],
  },
  {
    title: 'Software Developer Intern',
    company: 'J.D. Power',
    location: 'London, ON',
    period: 'May 2021 – Aug 2022',
    bullets: [
      'Developed and maintained internal automotive data tools using Java, Spring Boot, GWT, and Tomcat.',
      'Reduced data model creation time by 30% by designing a batch creation system.',
      'Designed UI components for visualizing and navigating complex vehicle data schemas.',
    ],
  },
]