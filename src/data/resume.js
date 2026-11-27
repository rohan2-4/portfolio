export const PROFILE = {
  name: 'Rohan Gadade',
  firstName: 'Rohan',
  lastName: 'Gadade',
  title: 'Python Developer | Full Stack Developer',
  roles: [
    'Python Developer',
    'Full Stack Developer',
    'FastAPI & React Engineer',
    'MSc Industrial Mathematics',
  ],
  location: 'Pune, Maharashtra, India',
  coordinates: '18.5204° N, 73.8567° E',
  phone: '7385326615',
  phoneFormatted: '+91 7385326615',
  email: 'rohangadade24@gmail.com',
  linkedin: 'https://linkedin.com/in/rohan-gadade-bb05aa2a7',
  linkedinHandle: 'linkedin.com/in/rohan-gadade-bb05aa2a7',
  github: 'https://github.com/rohan2-4',
  githubHandle: 'github.com/rohan2-4',
  website: 'https://rohan2-4.github.io/Mywebsite',
  websiteHandle: 'rohan2-4.github.io/Mywebsite',
  summary:
    'Entry-level Python and Full Stack Developer with an MSc in Industrial Mathematics with Computer Applications (CGPA 8.49, A+). Completed a 6-month Full Stack Development and Deep Learning internship, building and deploying FitTrack, a React and FastAPI application with JWT authentication, PostgreSQL, Docker and cloud deployment. Strong in Python, SQL, REST API design, data structures and OOP. Seeking a Python / Full Stack Developer role in Pune.',
  availability: 'Available for Python / Full Stack roles in Pune',
};

export const METRICS = [
  {
    value: '8.49',
    suffix: 'CGPA',
    label: 'MSc Industrial Mathematics',
    detail: 'Grade A+ · Savitribai Phule Pune University',
  },
  {
    value: '6',
    suffix: 'MOS',
    label: 'Industry Internship',
    detail: 'Deep Learning & Full Stack @ Om Intelligence',
  },
  {
    value: '4+',
    suffix: 'APPS',
    label: 'End-to-End Builds',
    detail: 'FastAPI, React, PostgreSQL, Docker & Bots',
  },
  {
    value: '5',
    suffix: 'CERTS',
    label: 'IBM SkillsBuild',
    detail: 'AI Fundamentals, Data Science & AI Literacy',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'all',
    label: 'All Stack',
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
  },
  {
    id: 'frontend',
    label: 'Frontend',
  },
  {
    id: 'databases',
    label: 'Databases',
  },
  {
    id: 'devops',
    label: 'Tools & DevOps',
  },
  {
    id: 'fundamentals',
    label: 'Languages & CS',
  },
];

export const SKILLS = [
  { name: 'Python', category: 'fundamentals', level: 'Primary', accent: 'cyan' },
  { name: 'FastAPI', category: 'backend', level: 'Production', accent: 'cyan' },
  { name: 'React.js', category: 'frontend', level: 'Production', accent: 'indigo' },
  { name: 'PostgreSQL', category: 'databases', level: 'Production', accent: 'cyan' },
  { name: 'JWT Authentication', category: 'backend', level: 'Security', accent: 'amber' },
  { name: 'Docker', category: 'devops', level: 'Containers', accent: 'cyan' },
  { name: 'REST APIs', category: 'backend', level: 'Architecture', accent: 'indigo' },
  { name: 'Pydantic', category: 'backend', level: 'Validation', accent: 'cyan' },
  { name: 'SQLAlchemy', category: 'backend', level: 'ORM', accent: 'indigo' },
  { name: 'SQL', category: 'fundamentals', level: 'Primary', accent: 'cyan' },
  { name: 'JavaScript', category: 'fundamentals', level: 'Frontend', accent: 'amber' },
  { name: 'HTML5 & CSS3', category: 'frontend', level: 'UI Craft', accent: 'indigo' },
  { name: 'Bootstrap', category: 'frontend', level: 'Responsive', accent: 'indigo' },
  { name: 'SQLite', category: 'databases', level: 'Embedded', accent: 'cyan' },
  { name: 'MySQL', category: 'databases', level: 'Relational', accent: 'indigo' },
  { name: 'Database Design', category: 'databases', level: 'Schema Modeling', accent: 'amber' },
  { name: 'Git & GitHub', category: 'devops', level: 'Version Control', accent: 'cyan' },
  { name: 'Postman', category: 'devops', level: 'API Testing', accent: 'amber' },
  { name: 'Render', category: 'devops', level: 'Cloud Deploy', accent: 'indigo' },
  { name: 'Power BI', category: 'devops', level: 'Analytics', accent: 'amber' },
  { name: 'VS Code', category: 'devops', level: 'IDE', accent: 'cyan' },
  { name: 'Java', category: 'fundamentals', level: 'Core', accent: 'indigo' },
  { name: 'C & PHP', category: 'fundamentals', level: 'Foundations', accent: 'indigo' },
  { name: 'Data Structures & Algorithms', category: 'fundamentals', level: 'Problem Solving', accent: 'cyan' },
  { name: 'Object-Oriented Programming', category: 'fundamentals', level: 'Design', accent: 'indigo' },
  { name: 'Unit Testing', category: 'fundamentals', level: 'Reliability', accent: 'amber' },
];

export const PROJECTS = [
  {
    id: 'fittrack',
    title: 'FitTrack',
    subtitle: 'Fitness Tracking Web App',
    badge: 'Flagship · Deployed on Render',
    stack: ['React (Vite)', 'FastAPI', 'PostgreSQL', 'JWT', 'Docker', 'Pydantic'],
    github: 'https://github.com/rohan2-4',
    summary:
      'Full-stack fitness tracking platform with a React (Vite) frontend and FastAPI backend, containerized with Docker and deployed to Render.',
    highlights: [
      'Implemented JWT authentication, secure REST endpoints, and dynamic calorie calculation logic with Pydantic request/response validation.',
      'Built workout logging, activity monitoring, and a responsive analytics dashboard.',
      'Tested and documented API endpoints with Postman and containerized the full stack using Docker.',
    ],
    previewType: 'fittrack',
    metrics: [
      { label: 'Auth', value: 'JWT Bearer' },
      { label: 'API Validation', value: 'Pydantic v2' },
      { label: 'Deployment', value: 'Docker + Render' },
    ],
  },
  {
    id: 'datasight',
    title: 'DataSight AI',
    subtitle: 'Data Analytics Platform',
    badge: 'Data & Analytics',
    stack: ['FastAPI', 'React', 'PostgreSQL', 'Pandas', 'JWT'],
    github: 'https://github.com/rohan2-4',
    summary:
      'Interactive analytics platform enabling users to upload CSV datasets, run automated profiling, visualize distributions, and export actionable insights.',
    highlights: [
      'Built secure JWT-authenticated user accounts with persistent dataset workspaces.',
      'Engineered a Pandas processing pipeline behind a FastAPI REST backend with PostgreSQL storage.',
      'Designed clean visual summaries and exportable insight reports for rapid exploration.',
    ],
    previewType: 'datasight',
    metrics: [
      { label: 'Engine', value: 'Pandas + FastAPI' },
      { label: 'Storage', value: 'PostgreSQL' },
      { label: 'Input', value: 'CSV Ingestion' },
    ],
  },
  {
    id: 'telegram-bot',
    title: 'Telegram Poll & Survey Bot',
    subtitle: 'Concurrent Polling Automation',
    badge: 'Python Automation',
    stack: ['Python', 'SQLite', 'Telegram Bot API'],
    github: 'https://github.com/rohan2-4',
    summary:
      'Automated Telegram bot engineered to create multi-step polls and surveys, collect real-time responses, and handle concurrent user sessions cleanly.',
    highlights: [
      'Architected stateful survey creation and response collection flows via Telegram Bot API.',
      'Persisted poll metadata and participant responses reliably in SQLite.',
      'Implemented defensive error handling for concurrent multi-user sessions.',
    ],
    previewType: 'telegram',
    metrics: [
      { label: 'Runtime', value: 'Python Async' },
      { label: 'Persistence', value: 'SQLite DB' },
      { label: 'Resilience', value: 'Concurrent Safe' },
    ],
  },
  {
    id: 'campuslinker',
    title: 'CampusLinker',
    subtitle: 'College Management System',
    badge: 'Relational ERP',
    stack: ['Flask', 'MySQL', 'Bootstrap'],
    github: 'https://github.com/rohan2-4',
    summary:
      'Comprehensive campus management web application streamlining student admissions, examination records, and fee administration.',
    highlights: [
      'Modeled a normalized relational MySQL schema for students, exams, admissions, and fee ledgers.',
      'Built server-rendered Flask workflows paired with responsive Bootstrap interfaces.',
      'Unified institutional operations into a single structured portal.',
    ],
    previewType: 'campuslinker',
    metrics: [
      { label: 'Backend', value: 'Flask MVC' },
      { label: 'Schema', value: 'Normalized MySQL' },
      { label: 'Modules', value: 'Admissions · Exams · Fees' },
    ],
  },
];

export const EXPERIENCE = [
  {
    period: 'Jan 2026 – Jun 2026',
    role: 'Deep Learning & Full Stack Development Intern',
    organization: 'Om Intelligence (AI Leela), Nashik',
    type: 'Internship · 6 Months',
    highlights: [
      'Built FitTrack end-to-end with a mentored team: FastAPI REST APIs, JWT authentication, React frontend, and PostgreSQL/SQLite data layer.',
      'Containerized the application with Docker, deployed it on Render, and tested and documented APIs using Postman.',
      'Followed a structured curriculum in Full Stack Development, Deep Learning, and Generative AI under industry mentorship.',
    ],
    tags: ['FastAPI', 'React', 'PostgreSQL', 'Docker', 'Render', 'Deep Learning'],
  },
  {
    period: 'Apr 2025 – May 2025',
    role: 'Generative AI & Full Stack Development Trainee',
    organization: 'Intensive Industry Training',
    type: 'Training Program',
    highlights: [
      'Trained in Generative AI, prompt engineering, and full stack web development.',
      'Built interactive web applications integrating AI APIs into user-facing workflows.',
    ],
    tags: ['Generative AI', 'Prompt Engineering', 'AI APIs', 'Full Stack'],
  },
];

export const EDUCATION = [
  {
    period: '2024 – 2026',
    degree: 'MSc, Industrial Mathematics with Computer Applications',
    institution: 'Nowrosjee Wadia College, Savitribai Phule Pune University',
    score: 'CGPA 8.49 · Grade A+',
    detail:
      'Bridged rigorous mathematical modeling, algorithms, and computer applications with hands-on software engineering.',
  },
  {
    period: '2020 – 2024',
    degree: 'BSc, Mathematics',
    institution: "Vidya Pratishthan's College, Baramati",
    score: '80% Aggregate',
    detail:
      'Built a strong analytical foundation in pure and applied mathematics, linear algebra, and quantitative reasoning.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    code: 'IBM-AI-01',
  },
  {
    title: 'Data Science',
    issuer: 'IBM Cloud Learn Hub',
    code: 'IBM-DS-02',
  },
  {
    title: 'IBM Data Science Community',
    issuer: 'IBM SkillsBuild',
    code: 'IBM-DSC-03',
  },
  {
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    code: 'IBM-GAI-04',
  },
  {
    title: 'AI Literacy',
    issuer: 'IBM SkillsBuild',
    code: 'IBM-AIL-05',
  },
];
