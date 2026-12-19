import Github from '@/components/svgs/Github';
import LinkedIn from '@/components/svgs/LinkedIn';
import Mail from '@/components/svgs/Mail';

export const heroConfig = {
  name: 'Adam Fariz',
  title: 'Full-Stack Developer & CS Student',
  avatar: '/assets/logo.png',
  location: 'Casablanca, Morocco',
  email: 'adam.fariz@um5r.ac.ma',
  headline: 'I ship fast, scalable web & AI products.',
  intro:
    'I build with React, Next.js, Node.js, and React Native — from an ERP platform with 70+ API endpoints to sub-150ms AI APIs and fintech & security tools.',
  introFr: '',
  availability: 'Open to work & freelance',
  now: 'Learning systems programming, distributed systems & AI engineering.',
  focusAreas: [
    { label: 'Web apps', technologies: ['Next.js', 'React', 'TypeScript'] },
    {
      label: 'Backend & APIs',
      technologies: ['Node.js', 'PostgreSQL', 'NestJS'],
    },
    {
      label: 'AI & mobile',
      technologies: ['Python', 'React Native', 'LLM APIs'],
    },
  ],
};

export const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/adam-fariz-3bba3b2a9',
    icon: <LinkedIn />,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/farizadam',
    icon: <Github />,
  },
  {
    name: 'Email',
    href: 'mailto:adam.fariz@um5r.ac.ma',
    icon: <Mail />,
  },
];
