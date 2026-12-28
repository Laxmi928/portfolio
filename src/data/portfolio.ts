export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  filterGroup: 'ai-fullstack' | 'react' | 'frontend';
  description: string;
  features: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  imageAspect: string;
  imageFit?: 'cover' | 'contain';
  githubUrl?: string;
  githubLabel?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  accentColor: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  tier: 'core' | 'project';
  tierLabel: string;
  description: string;
  items: SkillItem[];
}

export interface AchievementItem {
  id: string;
  rank: string;
  title: string;
  subtitle: string;
  details: string[];
  featured?: boolean;
}

export interface LeadershipItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  focus: string;
}

export const PROFILE = {
  logo: 'LAXMI.',
  heroName: 'Laxmi Kumari',
  fullName: 'Laxmi Singh',
  kicker: "Hello, I'm",
  roles: [
    'Frontend Developer',
    'ECE Undergraduate',
    'Tech Enthusiast',
    'Aspiring Full-Stack Developer',
    'Problem Solver',
  ],
  heroDescription:
    "I'm an Electronics & Communication Engineering student passionate about building interactive web experiences, exploring emerging technologies and solving real-world problems through code. I enjoy transforming ideas into functional products and continuously challenging myself through projects and hackathons.",
  email: 'laxmisingh13651@gmail.com',
  githubUrl: 'https://github.com/Laxmi928',
  githubUsername: 'Laxmi928',
  linkedinUrl: 'https://www.linkedin.com/in/laxmi-singh-377423303',
  location: 'Delhi, India',
  institution: 'Bhagwan Parshuram Institute of Technology (BPIT)',
  education: 'B.Tech in Electronics & Communication Engineering',
};

export const HERO_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-28_at_20.29.34_e83af72d.jpeg';

export const ABOUT_PARAGRAPHS = [
  "I'm Laxmi, an Electronics and Communication Engineering undergraduate at Bhagwan Parshuram Institute of Technology, Delhi.",
  'I am passionate about web development, building interactive applications and exploring how technology can solve everyday problems.',
  'My journey involves developing responsive interfaces, working with databases, experimenting with AI-powered applications and participating in hackathons.',
  'Beyond coding, I enjoy collaborating with teams, being part of technical communities and helping other students explore technology and development.',
];

export const ABOUT_CARDS = [
  {
    label: 'Education',
    value: 'B.Tech in Electronics & Communication Engineering',
  },
  {
    label: 'Institution',
    value: 'Bhagwan Parshuram Institute of Technology (BPIT)',
  },
  {
    label: 'Location',
    value: 'Delhi, India',
  },
  {
    label: 'Interests',
    value: 'Web Development, AI, Data Analysis, Hackathons and Emerging Technologies',
  },
];

export const CURRENTLY_EXPLORING = [
  'Advanced React',
  'Full-Stack Development',
  'Data Visualization',
  'AI-powered Applications',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    tier: 'core',
    tierLabel: 'Core Foundation',
    description: 'Primary languages for web development, algorithms, and coursework.',
    items: [
      { name: 'JavaScript', iconKey: 'javascript', accentColor: '#f7df1e' },
      { name: 'Python', iconKey: 'python', accentColor: '#60a5fa' },
      { name: 'Java', iconKey: 'java', accentColor: '#f97316' },
      { name: 'C', iconKey: 'c', accentColor: '#94a3b8' },
      { name: 'HTML', iconKey: 'html', accentColor: '#fb923c' },
      { name: 'CSS', iconKey: 'css', accentColor: '#60a5fa' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    tier: 'core',
    tierLabel: 'Core Foundation',
    description: 'Component-driven interfaces with responsive layouts and clean state.',
    items: [{ name: 'React.js', iconKey: 'react', accentColor: '#67e8f9' }],
  },
  {
    id: 'data',
    title: 'Data Analysis & Visualization',
    tier: 'core',
    tierLabel: 'Core Foundation',
    description: 'Numerical computing and interactive charting libraries.',
    items: [
      { name: 'NumPy', iconKey: 'numpy', accentColor: '#818cf8' },
      { name: 'Plotly', iconKey: 'plotly', accentColor: '#a78bfa' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    tier: 'core',
    tierLabel: 'Core Foundation',
    description: 'Relational and document databases for structured and flexible data.',
    items: [
      { name: 'MongoDB', iconKey: 'mongodb', accentColor: '#4ade80' },
      { name: 'PostgreSQL', iconKey: 'postgresql', accentColor: '#60a5fa' },
    ],
  },
  {
    id: 'backend-project',
    title: 'Backend & Project Technologies',
    tier: 'project',
    tierLabel: 'Used in Projects',
    description: 'Full-stack frameworks, styling systems, and state persistence used across builds.',
    items: [
      { name: 'Node.js', iconKey: 'nodejs', accentColor: '#4ade80' },
      { name: 'Express.js', iconKey: 'express', accentColor: '#e2e8f0' },
      { name: 'TypeScript', iconKey: 'typescript', accentColor: '#60a5fa' },
      { name: 'Supabase', iconKey: 'supabase', accentColor: '#34d399' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', accentColor: '#38bdf8' },
      { name: 'Context API', iconKey: 'context', accentColor: '#c4b5fd' },
      { name: 'LocalStorage', iconKey: 'storage', accentColor: '#a5b4fc' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    tier: 'project',
    tierLabel: 'Workflow & Tooling',
    description: 'Everyday tooling for authoring, version control, and bundling.',
    items: [
      { name: 'Visual Studio Code', iconKey: 'vscode', accentColor: '#60a5fa' },
      { name: 'Git', iconKey: 'git', accentColor: '#fb7185' },
      { name: 'GitHub', iconKey: 'github', accentColor: '#e2e8f0' },
      { name: 'Vite', iconKey: 'vite', accentColor: '#c084fc' },
      { name: 'Lucide React', iconKey: 'lucide', accentColor: '#f472b6' },
    ],
  },
  {
    id: 'ai-integrations',
    title: 'AI & Integrations',
    tier: 'project',
    tierLabel: 'Used in Projects',
    description: 'Model APIs and messaging integrations powering Udhaar Wise.',
    items: [
      { name: 'Google Gemini API', iconKey: 'gemini', accentColor: '#a78bfa' },
      { name: 'Groq API', iconKey: 'groq', accentColor: '#fb923c' },
      { name: 'WhatsApp Business Cloud API', iconKey: 'whatsapp', accentColor: '#4ade80' },
    ],
  },
];

/**
 * To add a new project later, simply append a new object matching ProjectItem
 * to the PROJECTS array below. The Projects grid and modal automatically render it.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'udhaar-wise',
    index: '01',
    title: 'Udhaar Wise – AI-Powered Business OS',
    shortTitle: 'Udhaar Wise',
    category: 'AI / Full-Stack Development',
    filterGroup: 'ai-fullstack',
    description:
      'An AI-powered, WhatsApp-first business management platform designed to help small businesses manage orders, inventory, customers and credit transactions through an integrated digital system.',
    features: [
      'WhatsApp Business integration for order processing.',
      'AI-powered natural language order parsing.',
      'Google Gemini as the primary AI provider.',
      'Groq as the fallback AI provider.',
      'Rule-based parsing as an additional fallback.',
      'Inventory management and low-stock alerts.',
      'Customer profile and purchase history management.',
      'Payment tracking and outstanding credit management.',
      'Customer intelligence and AI-generated insights.',
      'Business analytics dashboard.',
      'Supabase authentication.',
      'Real-time dashboard updates.',
    ],
    stack: [
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Supabase',
      'PostgreSQL',
      'Google Gemini API',
      'Groq API',
      'WhatsApp Business Cloud API',
    ],
    image: '/assets/aistudio/Screenshot_2026-12-28_205244_922e0ea4.png',
    imageAlt: 'Udhaar Wise AI-powered WhatsApp-first Business OS screenshot with tech stack badges and dashboard preview',
    imageAspect: 'aspect-[16/9]',
    imageFit: 'contain',
    githubLabel: 'Repository Link Coming Soon',
    featured: true,
  },
  {
    id: 'employee-management',
    index: '02',
    title: 'Employee Management System',
    shortTitle: 'Employee Management System',
    category: 'React Development',
    filterGroup: 'react',
    description:
      'Developed a role-based Employee Management System with separate Admin and Employee dashboards, enabling efficient task assignment and tracking.',
    features: [
      'Separate Admin and Employee dashboards.',
      'Dynamic employee signup and login.',
      'React Context API for state management.',
      'Task assignment and task tracking.',
      'Dashboard updates across roles.',
      'Responsive Tailwind CSS interface.',
      'LocalStorage-based data persistence.',
    ],
    stack: ['React.js', 'Context API', 'Tailwind CSS', 'LocalStorage'],
    image: '/src/assets/images/project_employee_mgmt_1798465499652.jpg',
    imageAlt: 'Employee Management System Kanban board and team task dashboard preview',
    imageAspect: 'aspect-[4/3]',
    githubUrl: 'https://github.com/Laxmi928/employee-management',
  },
  {
    id: 'invictus',
    index: '03',
    title: 'Invictus',
    shortTitle: 'Invictus',
    category: 'Frontend Development / Digital Wellness',
    filterGroup: 'frontend',
    description:
      'Developed a responsive digital wellness web application integrating Indian healing practices through interactive sound therapy, breathing mandalas and storytelling.',
    features: [
      'Interactive sound therapy experience.',
      'Animated breathing mandalas.',
      'Guided breathing animations.',
      'Digital storytelling.',
      'Personal journal persistence using LocalStorage.',
      'Responsive and accessible interface.',
      'Smooth CSS animations.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    image: '/src/assets/images/project_invictus_1798465497953.jpg',
    imageAlt: 'Invictus serene glowing concentric breathing mandala illustration',
    imageAspect: 'aspect-[4/3]',
    githubUrl: 'https://github.com/Laxmi928/invictus',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'girls-hackdays',
    rank: 'First Prize Winner',
    title: 'Girls Hackdays Delhi Hackathon 2026',
    subtitle: 'Organized by Commudle and CDN',
    details: ['Team: CodeHers'],
    featured: true,
  },
  {
    id: 'invictus-dtu',
    rank: '3rd Rank',
    title: 'Invictus DTU Hackathon',
    subtitle: 'Recognized for developing Digital Medicine',
    details: ['An innovative digital wellness platform integrating Indian healing practices'],
    featured: true,
  },
  {
    id: 'national-hackathons',
    rank: 'Finalist',
    title: 'National-Level Hackathons',
    subtitle: 'Multiple national-level appearances',
    details: ['Demonstrating problem-solving, teamwork and software development abilities'],
  },
  {
    id: 'case-study-competitions',
    rank: 'Finalist',
    title: 'Case Study Competitions',
    subtitle: 'Multiple business & technology competitions',
    details: ['Tackling structured business and technology problem statements'],
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: 'anveshan',
    index: '01',
    role: 'Member',
    organization: 'Anveshan Technical Society, BPIT',
    focus: 'Technical community involvement, team collaboration, and participation in technology-driven initiatives.',
  },
  {
    id: 'ecell-iitb',
    index: '02',
    role: 'Campus Ambassador',
    organization: 'E-Cell IIT Bombay',
    focus: 'Communication, outreach, and encouraging student engagement with entrepreneurship and innovation activities.',
  },
  {
    id: 'iit-delhi',
    index: '03',
    role: 'Campus Ambassador',
    organization: 'IIT Delhi',
    focus: 'Leadership initiatives, peer coordination, and helping students connect with campus-level tech programs.',
  },
];

export const LEADERSHIP_HIGHLIGHTS = [
  'Technical community involvement',
  'Team collaboration',
  'Communication',
  'Leadership initiatives',
  'Participation in technology-driven activities',
];
