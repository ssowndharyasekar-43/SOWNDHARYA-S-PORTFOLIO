import { IconType } from 'react-icons';
import { AiFillGithub, AiOutlineMail, AiFillLinkedin, AiFillInstagram } from 'react-icons/ai';

export type SkillItem = {
  name: string;
  level: number;
  description: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  stack: string;
  image: string;
  github: string;
  demo: string;
};

export type ServiceItem = {
  title: string;
  description: string;
};

export const socialLinks = [
  {
    label: 'LinkedIn',
    icon: AiFillLinkedin,
    href: 'https://www.linkedin.com/in/sowndharya-sowndharya-a66055380',
  },
  { label: 'GitHub', icon: AiFillGithub, href: 'https://github.com/s-sowndharya' },
  { label: 'Email', icon: AiOutlineMail, href: 'mailto:ssowndharyasekar@gmail.com' },
  { label: 'Instagram', icon: AiFillInstagram, href: 'https://www.instagram.com/s.sowndharya' },
];

export const skills: SkillItem[] = [
  { name: 'JavaScript', level: 96, description: 'Interactive, engaging frontend experiences.' },
  { name: 'React.js', level: 94, description: 'Component-driven web applications with modern state patterns.' },
  { name: 'Node.js', level: 90, description: 'Backend services and APIs with performance-driven architecture.' },
  { name: 'HTML', level: 98, description: 'Semantic, accessible markup for any device.' },
  { name: 'CSS', level: 95, description: 'Modern layouts, animations, and responsive visuals.' },
  { name: 'TypeScript', level: 92, description: 'Strong typed JavaScript for resilient applications.' },
  { name: 'Python', level: 86, description: 'Problem-solving and scripting for backend workflows.' },
  { name: 'C', level: 80, description: 'Foundational programming with disciplined logic.' },
  { name: 'MongoDB', level: 88, description: 'Flexible, document-driven database solutions.' },
  { name: 'UI/UX Design', level: 91, description: 'User-centered design with polished interactions.' },
];

export const projects: ProjectItem[] = [
  {
    title: 'Portfolio Website',
    description: 'A premium personal brand website with smooth animations and glassmorphism styling.',
    stack: 'React · TypeScript · Tailwind CSS',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com/s-sowndharya/portfolio',
    demo: '#',
  },
  {
    title: 'Full Stack Web Application',
    description: 'A scalable application combining frontend interactivity with backend services.',
    stack: 'React · Node.js · MongoDB',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com/s-sowndharya/fullstack-app',
    demo: '#',
  },
  {
    title: 'UI/UX Design Project',
    description: 'A design exploration focused on seamless, premium SaaS-like interfaces.',
    stack: 'Figma · Prototyping · Design Systems',
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80',
    github: 'https://github.com/s-sowndharya/uiux-project',
    demo: '#',
  },
];

