/**
 * Portfolio content populated from Ajay Kumar KR's resume.
 * Replace placeholder social URLs (github, linkedin) with your exact profile links when ready.
 */

export type ProjectCategory = 'Data & ML' | 'AI & Full-Stack';

export type PreviewVariant = 'analytics' | 'prediction' | 'seo';

export interface SocialLinks {
  github: string;
  linkedin: string;
  x: string;
  instagram: string;
}

export interface Profile {
  name: string;
  monogram: string;
  role: string;
  location: string;
  timezoneLabel: string;
  availability: string;
  headlineLeading: string;
  headlineAccentOne: string;
  headlineMiddle: string;
  headlineAccentTwo: string;
  bio: string;
  highlights: { label: string; value: string }[];
  socials: SocialLinks;
}

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  context: string;
  summary: string;
  problem: string;
  architecture: string;
  deliverables: string[];
  highlights: ProjectHighlight[];
  stack: string[];
  repoUrl: string;
  previewVariant: PreviewVariant;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  subtitle: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: { name: string; detail: string }[];
}

export interface AchievementItem {
  id: string;
  year: string;
  award: string;
  event: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE: Profile = {
  name: 'Ajay Kumar KR',
  monogram: 'AK',
  role: 'Data Analyst',
  location: 'Bengaluru, Karnataka',
  timezoneLabel: 'IST (UTC+5:30)',
  availability: 'Seeking Data Science / Analyst & Full-Stack roles',
  headlineLeading: 'Turning',
  headlineAccentOne: 'complex data',
  headlineMiddle: 'into',
  headlineAccentTwo: 'intelligent',
  bio: 'Final-year Information Science and Engineering student skilled in Python, SQL, machine learning, and exploratory data analysis. Experienced in shipping data-driven applications across defect analytics, mandi price prediction, and AI-powered SEO intelligence.',
  highlights: [
    { label: 'Education', value: 'B.E. ISE (2023–2027) · CGPA 8.0/10' },
    { label: 'Data & ML', value: 'Python · SQL · Pandas · Scikit-learn' },
    { label: 'Full-Stack & AI', value: 'FastAPI · React · PostgreSQL · MongoDB' },
  ],
  socials: {
    github: 'https://github.com/AjayKumarKR07',
    linkedin: 'https://linkedin.com',
    x: 'https://x.com/ajaykumarkr2005',
    instagram: 'https://www.instagram.com/allu_ajay_0_7',
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'tracepilot',
    index: '01',
    title: 'TracePilot',
    tagline: 'Intelligent Software Defect Tracking System',
    category: 'AI & Full-Stack',
    year: '2026',
    context: 'Infosys Springboard 7.0 Internship',
    summary:
      'End-to-end defect tracking and sprint analytics workspace uniting real-time operational metrics with Gemini AI defect diagnostics and test-case generation.',
    problem:
      'Engineering teams struggle to spot recurring defect bottlenecks across sprints without manual spreadsheet exports or disconnected issue-tracking workflows.',
    architecture:
      'Built a Python + FastAPI backend backed by PostgreSQL with secure authentication, REST APIs, and real-time notifications, paired with a React analytics dashboard and Gemini AI insights.',
    deliverables: [
      'Built defect analytics covering resolution rate, average resolution time, and workload distribution.',
      'Developed defect tracking and sprint management features using Python, FastAPI, React, and PostgreSQL.',
      'Integrated Gemini AI for defect analysis, automated test-case generation, and sprint insights.',
      'Implemented secure authentication, REST APIs, and real-time notifications.',
    ],
    highlights: [
      { label: 'Analytics', value: 'Resolution & Load' },
      { label: 'AI Engine', value: 'Gemini AI' },
      { label: 'Backend', value: 'FastAPI + Postgres' },
    ],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Gemini AI', 'REST APIs'],
    repoUrl: 'https://github.com/AjayKumarKR07?tab=repositories',
    previewVariant: 'analytics',
  },
  {
    id: 'agroconnect-360',
    index: '02',
    title: 'AgroConnect 360',
    tagline: 'AI-Powered Smart Agriculture Platform',
    category: 'Data & ML',
    year: '2025',
    context: 'Applied ML & Marketplace Build',
    summary:
      'Data-driven agricultural platform combining historical mandi price forecasting, crop disease detection, weather intelligence, and a direct crop marketplace.',
    problem:
      'Farmers lack unified access to historical commodity price forecasts, localized weather signals, and direct order channels when deciding when and where to sell produce.',
    architecture:
      'Trained a Scikit-learn Random Forest regression pipeline on historical mandi datasets from Data.gov.in and Agmarknet, integrated with weather data, disease detection, and marketplace order workflows.',
    deliverables: [
      'Developed price prediction using Scikit-learn Random Forest regression on historical mandi data from Data.gov.in and Agmarknet.',
      'Built crop disease detection and market insight features integrating weather data to support farming decisions.',
      'Created a marketplace supporting crop management, order processing, and payment integration.',
    ],
    highlights: [
      { label: 'Model', value: 'Random Forest' },
      { label: 'Data Sources', value: 'Data.gov.in / Agmarknet' },
      { label: 'Workflow', value: 'ML + Marketplace' },
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Weather APIs', 'Marketplace'],
    repoUrl: 'https://github.com/AjayKumarKR07?tab=repositories',
    previewVariant: 'prediction',
  },
  {
    id: 'rankmetric',
    index: '03',
    title: 'RankMetric',
    tagline: 'AI-Powered SEO Intelligence Platform',
    category: 'AI & Full-Stack',
    year: '2025',
    context: 'Full-Stack Analytics Platform',
    summary:
      'Search intelligence suite for tracking keyword rank trajectories, auditing Core Web Vitals, benchmarking competitors, and generating automated PDF reports.',
    problem:
      'Site owners often juggle separate rank trackers, performance auditors, and manual reporting docs to translate technical SEO metrics into prioritized fixes.',
    architecture:
      'Engineered a TypeScript + React frontend connected to Node.js REST APIs and MongoDB to store rank history, compute Core Web Vitals audits, and export automated PDF intelligence reports.',
    deliverables: [
      'Developed keyword rank tracking with ranking history and historical performance visualization.',
      'Implemented Core Web Vitals monitoring, competitor analysis, and AI-powered recommendations.',
      'Built REST APIs, analysis history, and automated PDF reporting using React, TypeScript, Node.js, and MongoDB.',
    ],
    highlights: [
      { label: 'Telemetry', value: 'Core Web Vitals' },
      { label: 'Reporting', value: 'Automated PDF' },
      { label: 'Stack', value: 'TS · Node · MongoDB' },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'REST APIs'],
    repoUrl: 'https://github.com/AjayKumarKR07?tab=repositories',
    previewVariant: 'seo',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'infosys-springboard',
    period: 'Aug 2026 – Oct 2026',
    role: 'Intern',
    organization: 'Infosys Springboard 7.0',
    subtitle: 'TracePilot – Intelligent Software Defect Tracking System',
    summary:
      'Built and integrated an AI-assisted software defect tracking and sprint analytics platform across Python, FastAPI, React, and PostgreSQL.',
    bullets: [
      'Built defect analytics covering resolution rate, average resolution time, and workload distribution.',
      'Developed defect tracking and sprint management features using Python, FastAPI, React, and PostgreSQL.',
      'Integrated Gemini AI for defect analysis, test-case generation, and sprint insights.',
      'Implemented secure authentication, REST APIs, and real-time notifications.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Gemini AI'],
  },
  {
    id: 'hkbk-education',
    period: '2023 – 2027 (Expected)',
    role: 'B.E. in Information Science and Engineering',
    organization: 'HKBK College of Engineering, Bengaluru',
    subtitle: 'CGPA: 8.0 / 10',
    summary:
      'Undergraduate coursework and applied hackathon projects spanning data structures, SQL databases, statistical data analysis, machine learning, and web systems.',
    bullets: [
      'Maintaining an 8.0/10 CGPA while shipping end-to-end data science and full-stack projects.',
      'Competed in national & regional software hackathons including CHAOS 2026, Cardano Asia IBW 2025, and Micro Labs 2025.',
    ],
    stack: ['Python', 'SQL', 'Java', 'Machine Learning', 'Data Analysis'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Data Analysis & ML',
    subtitle: 'Cleaning, exploratory analysis, feature engineering & predictive modeling',
    items: [
      { name: 'Python & SQL', detail: 'Data wrangling, querying, scripting, and statistical pipelines' },
      { name: 'Pandas & NumPy', detail: 'Data cleaning, transformation, and exploratory analysis (EDA)' },
      { name: 'Scikit-learn', detail: 'Regression modeling, feature engineering, and model evaluation' },
      { name: 'Java', detail: 'Object-oriented programming and algorithmic problem solving' },
    ],
  },
  {
    title: 'Visualization & BI',
    subtitle: 'Turning metrics into clear, decision-ready dashboards & reports',
    items: [
      { name: 'Tableau', detail: 'Interactive visual analytics and multi-dimensional KPI views' },
      { name: 'Power BI', detail: 'Business reporting, data modeling, and trend dashboards' },
      { name: 'Data Visualization', detail: 'Historical rank charts, defect metrics, and PDF reporting' },
      { name: 'Defect & SEO Metrics', detail: 'Resolution rate, workload balance, and Core Web Vitals' },
    ],
  },
  {
    title: 'Web & APIs',
    subtitle: 'Building responsive frontends and structured API backends',
    items: [
      { name: 'React & TypeScript', detail: 'Interactive dashboards, charts, and modular UI components' },
      { name: 'FastAPI', detail: 'High-speed Python REST APIs with clean validation and auth' },
      { name: 'Node.js & REST APIs', detail: 'Backend services, real-time notifications, and PDF workflows' },
      { name: 'Gemini AI Integration', detail: 'Automated defect insights, test generation, and SEO tips' },
    ],
  },
  {
    title: 'Databases & Dev Tools',
    subtitle: 'Reliable persistence and reproducible engineering workflows',
    items: [
      { name: 'PostgreSQL', detail: 'Relational schemas for defect tracking and analytics queries' },
      { name: 'MongoDB', detail: 'Document storage for analysis history and AI agent workflows' },
      { name: 'Git & GitHub', detail: 'Version control, branch workflows, and collaborative codebases' },
      { name: 'Docker', detail: 'Containerized local development and service packaging' },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'chaos-2026',
    year: '2026',
    award: 'Winner — Best Use of MongoDB Award',
    event: 'CHAOS 8-Hour Software Hackathon 2026',
    detail: 'Awarded for JARVIS, a personal AI agent built during an intensive 8-hour sprint.',
  },
  {
    id: 'cardano-2025',
    year: '2025',
    award: 'Top 5 Finalist (250+ Teams)',
    event: 'Cardano Asia IBW Hackathon 2025',
    detail: 'Ranked in the top 5 out of more than 250 competing engineering teams.',
  },
  {
    id: 'microlabs-2025',
    year: '2025',
    award: '7th Place (200 Teams)',
    event: 'Micro Labs Hackathon 2025',
    detail: 'Placed 7th overall among 200 participating teams.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Programming in Java', issuer: 'NPTEL' },
  { title: 'AI Foundation Certification', issuer: 'Oracle' },
  { title: 'Data Visualization with Python', issuer: 'IBM Cognitive Class' },
  { title: 'Power BI for Beginners', issuer: 'Simplilearn' },
];
