import { Project, Experience, Skill, Service, Testimonial } from './types';

export const SKILLS: Skill[] = [
  { name: 'AutoCAD', category: 'engineering' },
  { name: 'Fusion 360', category: 'engineering' },
  { name: 'SolidWorks', category: 'engineering' },
  { name: 'Inventor', category: 'engineering' },
  { name: 'Mechanical Design', category: 'engineering' },
  { name: 'Research Writing', category: 'engineering' },
  
  { name: 'HTML/CSS', category: 'software' },
  { name: 'JavaScript/TS', category: 'software' },
  { name: 'React', category: 'software' },
  { name: 'Next.js', category: 'software' },
  { name: 'Node.js', category: 'software' },
  { name: 'Express', category: 'software' },
  { name: 'MongoDB', category: 'software' },
  { name: 'Tailwind CSS', category: 'software' },
  { name: 'Git/GitHub', category: 'software' },
  
  { name: 'Figma', category: 'tools' },
  { name: 'VS Code', category: 'tools' },
  { name: 'Postman', category: 'tools' },
  { name: 'Excel/Office', category: 'tools' },
  
  { name: 'Communication', category: 'soft' },
  { name: 'Critical Thinking', category: 'soft' },
  { name: 'Team Collaboration', category: 'soft' },
  { name: 'Problem Solving', category: 'soft' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Biomass Pelleting Machine',
    description: 'Design and optimization of a high-efficiency biomass pelleting machine for sustainable fuel production.',
    category: 'engineering',
    techStack: ['SolidWorks', 'Mechanical Design', 'R&D'],
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'Full Stack Task Manager',
    description: 'A comprehensive task management system with real-time updates and team collaboration features.',
    category: 'software',
    techStack: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    githubUrl: '#',
    liveUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Industrial Manufacturing Line',
    description: 'Redesigning a manufacturing floor layout using CAD to improve efficiency by 15%.',
    category: 'engineering',
    techStack: ['AutoCAD', 'Inventor', 'Industrial Eng'],
    imageUrl: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    title: 'Inventory Management Dashboard',
    description: 'An enterprise-level dashboard reflecting real-time stock levels and supply chain logistics.',
    category: 'software',
    techStack: ['Next.js', 'Express', 'PostgreSQL', 'Recharts'],
    githubUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '5',
    title: 'Weather App',
    description: 'Modern weather application using real-time API data and dynamic animations.',
    category: 'software',
    techStack: ['JavaScript', 'REST API', 'Framer Motion'],
    githubUrl: '#',
    liveUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1504608510435-919983283253?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '6',
    title: 'Engineering Calculator App',
    description: 'A specialized tool for mechanical engineers to calculate thermal expansion and stress values.',
    category: 'software',
    techStack: ['TypeScript', 'React', 'Calculations'],
    githubUrl: '#',
    imageUrl: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&q=80&w=800',
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: '1',
    company: 'Tech Academy / Self-Directed',
    role: 'Full Stack Development Immersive',
    period: '2025 - Present',
    description: [
      'Mastering modern web technologies: React, Node.js, and TypeScript.',
      'Building scalable applications with a focus on clean code and performance.',
      'Applying engineering problem-solving logic to software architecture.'
    ],
    type: 'software',
  },
  {
    id: '2',
    company: 'Alpha Engineering Solutions',
    role: 'Mechanical Design Engineer Intern',
    period: '2024 - 2025',
    description: [
      'Developed detailed 3D models and technical drawings for industrial machinery.',
      'Conducted stress analysis and material selection for production components.',
      'Collaborated with manufacturing teams to optimize assembly processes.'
    ],
    type: 'engineering',
  },
  {
    id: '3',
    company: 'University of Engineering',
    role: 'B.Sc. Mechanical Engineering',
    period: '2020 - 2024',
    description: [
      'Focused on Thermodynamics, Fluid Mechanics, and Machine Design.',
      'Senior Project: Automated Biomass Pelleting System - Featured in University Tech Fair.',
      'Developed strong analytical foundation and research skills.'
    ],
    type: 'education',
  },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Full Stack Development',
    description: 'Building robust, scalable web applications using the latest technologies like React, Node.js, and Express.',
    icon: 'Code2',
  },
  {
    id: '2',
    title: 'Mechanical Design',
    description: 'Specialized in 3D modeling and CAD design for industrial components and mechanical systems.',
    icon: 'Settings',
  },
  {
    id: '3',
    title: 'Technical Documentation',
    description: 'Crafting precise technical manuals, research papers, and documentation for both engineering and software projects.',
    icon: 'FileText',
  },
  {
    id: '4',
    title: 'UI/UX for Engineering',
    description: 'Designing intuitive interfaces for technical software and industrial dashboard systems.',
    icon: 'Layout',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Project Manager at Alpha Eng',
    content: 'An incredible asset to the team. The ability to bridge mechanical constraints with software logic is a rare and valuable skill set.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: '2',
    name: 'Mark Chen',
    role: 'Senior Developer',
    content: 'Their transition into software has been seamless. The analytical discipline from engineering shows in every line of code they write.',
    avatar: 'https://i.pravatar.cc/150?u=mark',
  },
];
