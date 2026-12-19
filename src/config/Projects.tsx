import CSS from '@/components/technologies/CSS';
import ExpressJs from '@/components/technologies/ExpressJs';
import Html from '@/components/technologies/Html';
import JavaScript from '@/components/technologies/JavaScript';
import MongoDB from '@/components/technologies/MongoDB';
import Netlify from '@/components/technologies/Netlify';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Postman from '@/components/technologies/Postman';
import Python from '@/components/technologies/Python';
import ReactIcon from '@/components/technologies/ReactIcon';
import TailwindCss from '@/components/technologies/TailwindCss';
import TypeScript from '@/components/technologies/TypeScript';
import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    title: 'Achno Waq3',
    category: 'Web App',
    highlight:
      'Serverless live news map of Morocco tracking 25 cities in Arabic, French & English.',
    description:
      'A multi-threaded Python scraper aggregates 24 Moroccan RSS feeds via GitHub Actions, with accent- and Arabic-prefix-aware city matching, 9-topic classification, a rolling 30-day archive, and an interactive React 19 + Leaflet map with instant multilingual search and a mobile bottom-sheet feed.',
    image: '/project/achno-waq3.webp',
    link: 'https://achnowaq3.netlify.app/',
    github: 'https://github.com/farizadam/Achno-Waq3',
    technologies: [
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Python', icon: <Python key="python" /> },
      { name: 'Netlify', icon: <Netlify key="netlify" /> },
    ],
    live: 'https://achnowaq3.netlify.app/',
    details: false,
    projectDetailsPageSlug: '',
    status: 'live',
  },
  {
    title: 'Hssabati ERP',
    category: 'Web App',
    highlight:
      'A full ERP platform covering sales, procurement, inventory, treasury, budgeting, and HR, built as sole developer.',
    description:
      'Quote-to-invoice workflows, transactional order confirmation with stock reservation and credit-limit control, executive financial dashboard, role-based access control with Clerk, PDF document generation, and an AI-assisted recruiting pipeline with CV parsing and candidate scoring. 70+ API endpoints and 30+ data models.',
    image: '/project/erp.webp',
    link: '#',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
    ],
    live: '#',
    details: false,
    projectDetailsPageSlug: '',
    status: 'live',
  },
  {
    title: 'Atlas Marketplace',
    category: 'Web App',
    highlight:
      'A multi-vendor B2B/B2C marketplace for school and office supplies in Morocco (~109k LOC).',
    description:
      'Role-based access control and authorization hardening, B2B storefront with wholesale pricing tiers, automated business document PDFs, and order fulfillment workflows with courier dispatch across multiple warehouses.',
    image: '/project/atlas.webp',
    link: 'https://atlasmarketplace.ma/',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
    ],
    live: 'https://atlasmarketplace.ma/',
    details: false,
    projectDetailsPageSlug: '',
    status: 'live',
  },
  {
    title: 'WordPress & WooCommerce Websites',
    category: 'Web App',
    highlight:
      'Built and launched multiple websites and online stores from scratch.',
    description:
      'Extended them with custom PHP/CSS, automating variable product synchronization across product lines, and eliminating catalog sync and media loading bottlenecks.',
    image: '/project/ecommerce_ai.webp',
    link: '#',
    technologies: [
      { name: 'HTML5', icon: <Html key="html" /> },
      { name: 'CSS3', icon: <CSS key="css" /> },
    ],
    live: '#',
    details: false,
    projectDetailsPageSlug: '',
    status: 'live',
  },
  {
    title: 'Resume AI',
    category: 'AI',
    highlight: 'LLM-driven resume generation and mock interviews',
    description:
      'AI-Powered Resume & Mock Interviewer Platform. Engineered an open-source, full-stack web application to automate dynamic resume generation and conduct interactive technical mock interviews.',
    image: '/project/resumeai.webp',
    link: 'https://github.com/farizadam/resume-ai',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'Express.js', icon: <ExpressJs key="express" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
    ],
    live: 'https://github.com/farizadam/resume-ai',
    details: false,
    projectDetailsPageSlug: '',
    status: 'open-source',
  },
  {
    title: 'Airport Carpooling Platform',
    category: 'Mobile',
    highlight: 'Stripe Connect Express multi-party payouts',
    description:
      'Mobile carpooling application engineered for airport ride matching, featuring a multi-party payment pipeline integrating Stripe Connect Express for automated driver payouts.',
    image: '/project/covoitair.webp',
    link: 'https://github.com/farizadam/airport-app',
    technologies: [
      { name: 'React Native', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Node.js', icon: <NodeJs key="node" /> },
      { name: 'Express.js', icon: <ExpressJs key="express" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
    ],
    live: '#',
    details: false,
    projectDetailsPageSlug: '',
    status: 'open-source',
  },
  {
    title: 'Learnify',
    category: 'Web App',
    highlight: 'Dockerized LMS with role-based access control',
    description:
      'Containerized Learning Management System with dedicated student and instructor portals, dynamic quiz generation, and robust role-based access control.',
    image: '/project/learnify.webp',
    link: 'https://github.com/farizadam/learnify',
    technologies: [
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
      { name: 'Node.js', icon: <NodeJs key="node" /> },
      { name: 'Express.js', icon: <ExpressJs key="express" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      { name: 'Postman', icon: <Postman key="postman" /> },
    ],
    live: 'https://github.com/farizadam/learnify',
    details: false,
    projectDetailsPageSlug: '',
    status: 'open-source',
  },
  {
    title: 'Fact Check',
    category: 'Browser Extension',
    highlight: 'Real-time DOM claim verification',
    description:
      'Real-Time Browser Extension capturing DOM text for claim verification, backed by an asynchronous Express REST API evaluating claims against external datasets.',
    image: '/project/factcheck.webp',
    link: 'https://github.com/farizadam/fact_check',
    technologies: [
      { name: 'JavaScript', icon: <JavaScript key="javascript" /> },
      { name: 'Node.js', icon: <NodeJs key="node" /> },
      { name: 'Express.js', icon: <ExpressJs key="express" /> },
    ],
    live: 'https://github.com/farizadam/fact_check',
    details: false,
    projectDetailsPageSlug: '',
    status: 'open-source',
  },
];
