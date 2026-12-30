/**
 * Centralized portfolio data.
 * Replace the placeholder strings, URLs, and image paths below with your real details.
 */

export const PROFILE = {
  brandName: 'Smit',
  initials: 'SV',
  resumeUrl: '/Smit_Resume.pdf',
  roleLabel: 'MATHEMATICS & COMPUTING ENGINEERING',
  headlineLine1: 'BUILDING',
  headlineAccent: 'INTELLIGENT',
  headlineLine2: 'SYSTEMS',
  intro:
    'I turn complex technical concepts into practical applications, with a focus on intelligent systems, scalable backend architectures, and thoughtful software development. My work spans retrieval-augmented generation, multi-agent architectures, model fine-tuning, and full-stack engineering.',
  aboutParagraph:
    "Hi, I'm Smit, pursuing Mathematics and Computing Engineering. I'm interested in AI, Machine Learning, and Software Engineering. I'm a fast learner who enjoys exploring new topics, experimenting with technologies, staying open to different domains, and adapting easily to new work environments.",
  aboutMeta: [
    { label: 'Location', value: 'Surat, Gujarat' },
    { label: 'Availability', value: 'Open to Engineering Roles & Collaborations (Online or Offline)' },
    { label: 'Focus', value: 'Java Engineering & Applied AI' },
  ],
  contact: {
    heading: 'Connect now',
    invitation:
      "Interested in working together? I'm open to software engineering and AI/ML opportunities, technical collaborations, and ideas worth building. Feel free to reach out - I'd be happy to connect.",
    email: 'smitvaviya07@gmail.com',
    whatsappNumber: '9099628628',
    whatsappDisplay: 'Message on WhatsApp',
    github: 'https://github.com/Smit0007',
    linkedin: 'https://www.linkedin.com/in/smit-vaviya-5a8116299/',
    facebook: 'https://www.facebook.com/vaviya.smit',
  },
  copyrightYear: new Date().getFullYear(),
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS = [
  {
    id: 'raglab',
    title: 'RAGLab',
    description:
      'A multi-tenant RAG platform for grounded LLM responses, combining advanced retrieval, asynchronous ingestion, and multi-representation vector search.',
    highlights: [
      'Five retrieval strategies delivering 2,767+ QPS, four embedding representations, and automated PII redaction.',
      'Custom Redis-free RCache delivering 21,541 req/sec at 0.63 ms p95, with persistence and automated failover.',
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Next.js',
      'PostgreSQL',
      'pgvector',
      'Gemini API',
      'Kafka',
      'Docker',
      'RCache',
    ],
    screenshot: '/images/projects/raglab.png',
    urlLabel: 'raglab.example.com',
    liveUrl: '',
    githubUrl: 'https://github.com/yourusername/raglab',
    accent: '#b6532c',
  },
  {
    id: 'agentforge',
    title: 'AgentForge',
    description:
      'A deployed multi-agent RAG and research platform combining domain-specific fine-tuning, intelligent model routing, and semantic retrieval.',
    highlights: [
      'QLoRA fine-tuning for Qwen2.5-3B, intelligent model routing, and semantic retrieval achieving 96.1 req/s.',
      'Kafka-based reliability and PostgreSQL disaster recovery with 1.21-second RTO, backed by 100 automated tests.',
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Python',
      'FastAPI',
      'Next.js',
      'PostgreSQL',
      'pgvector',
      'Kafka',
      'Gemini API',
      'Docker',
      'Prometheus',
      'Grafana',
    ],
    screenshot: '/images/projects/agentforge.png',
    urlLabel: 'agentforge.example.com',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/agentforge',
    accent: '#67664b',
  },
];

export const NOTABLE_WORK = [
  {
    id: 'lab-made-diamond',
    title: 'LabMadeDiamond',
    category: 'Project',
    description:
      'Full-stack B2B diamond inventory and quotation platform with catalog filtering, quote request flows, approval workflows, and Excel batch uploads.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Docker'],
    url: 'https://github.com/Smit0007/LabMadeDiamond',
  },
  {
    id: 'smart-traffic-density-control',
    title: 'Smart Traffic Density Control',
    category: 'Project',
    description:
      'Real-time computer vision system using YOLO and Haar cascade fallback to count vehicles across lanes and dynamically optimize signal timing.',
    tags: ['Python', 'YOLO', 'Computer Vision'],
    url: 'https://github.com/Smit0007/smart-traffic-density-control',
  },
  {
    id: 'libredb-studio',
    title: 'LibreDB Studio',
    category: 'Open Source',
    description:
      'Resolved 3 issues: migrated provider SDK to 0.6.0 (#3615), fixed OIDC X-Forwarded-Host/Proto header injection (#2270), and enabled SQL Server SELECT TOP inline editing (#2265).',
    tags: ['Open Source', 'Security', 'SQL Server', 'SDK'],
    url: 'https://github.com/Smit0007/libredb-studio',
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Backend Development',
    items: ['Spring Boot', 'Node.js', 'Express', 'FastAPI'],
  },
  {
    title: 'Frontend Development',
    items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'AI & Machine Learning',
    items: [
      'PyTorch',
      'RAG',
      'LLMs',
      'QLoRA',
      'Fine-tuning',
      'Multi-Agent Systems',
      'PINN',
      'PDE Modeling',
    ],
  },
  {
    title: 'Databases & Search',
    items: ['PostgreSQL', 'pgvector', 'MongoDB', 'Vector Search'],
  },
  {
    title: 'Infrastructure & Tools',
    items: [
      'Kafka',
      'Docker',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
      'Git',
      'GitHub',
    ],
  },
  {
    title: 'Marketing & Analytics',
    items: [
      'Meta Business Suite',
      'Google Analytics',
      'Looker Studio',
      'Meta Graph API',
    ],
  },
  {
    title: 'Soft Skills',
    items: [
      'Problem Framing',
      'Critical Thinking',
      'Stakeholder Communication',
      'Data-Driven Decision Making',
      'Social Media Marketing',
      'Adobe',
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Cybersecurity Intern',
    organization: 'Centre for Development of Advanced Computing (C-DAC)',
    duration: 'June 2025 — August 2025',
    summary:
      'Conducted security assessments of web application file uploads, identifying vulnerabilities that could lead to remote code execution and server compromise. Used DVWA, Burp Suite, fuzzing, and automated vulnerability scanning to investigate upload validation bypasses. Implemented defensive controls including server-side validation, MIME/content verification, upload filtering, and sandboxed file handling.',
  },
  {
    role: 'Social Media & Marketing Consultant',
    organization: 'Self-Employed · Freelance',
    duration: '2023 — December 2025',
    summary:
      'Managed and scaled Instagram and Facebook accounts for 10+ individual businesses and startups, achieving 100%+ audience engagement growth. Used Meta Business Suite and Instagram analytics to monitor KPIs, identify engagement patterns, and optimize content strategies. Created marketing creatives using Canva, Adobe Photoshop, and After Effects while maintaining brand consistency. Delivered performance reports and actionable recommendations based on reach, impressions, and engagement metrics. Managed end-to-end marketing operations, including content planning, scheduling, graphic design, and growth strategy.',
  },
];
