export const siteMeta = {
  name: 'Sachinn P',
  email: 'sachinn2413@gmail.com',
  website: 'https://sachinnp.netlify.app/',
  github: 'https://github.com/Sachinn-p',
  linkedin: 'https://www.linkedin.com/in/sachinn-p/',
  linkedinId: 'sachinn-p',
  location: 'Namakkal, Tamil Nadu',
  motto: 'Go deep. Break things. Learn why.',
  description:
    'Backend-focused software engineer building and deploying production FastAPI services, React frontends, and AWS infrastructure.',
};

export const navItems = [
  { href: '#hero', label: 'Hero' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#live-systems', label: 'Live' },
  { href: '#projects', label: 'Projects' },
  { href: '#credentials', label: 'Education' },
  { href: '#terminal', label: 'Terminal' },
  { href: '#footer', label: 'PiNG-ME!' },
];

export const heroContent = {
  eyebrow: 'Curiosity is my operating system',
  heading: ["I'm a", 'Software', 'Engineer.'],
  description:
    'Backend-focused software engineer experienced in building and deploying production FastAPI services, React frontends and AWS infrastructure. I have delivered live systems used in real institutional admission cycles and multi-shop billing, with hands-on work in CI/CD, Infrastructure as Code and LLM-powered applications.',
  pills: ['FastAPI · React · AWS', 'Technical Development Intern — ClosedCircuit AI', siteMeta.location],
  profile: {
    label: 'Backend-first / production systems',
    blurb: 'Shipping FastAPI services, real-time WebRTC/WebSocket features, and LLM-powered apps from dev to cloud deployment.',
  },
  primaryCta: {
    href: '#projects',
    label: 'Inspect Projects',
  },
  secondaryCta: {
    href: `mailto:${siteMeta.email}`,
    label: 'Ping Me',
  },
};

export const skillsSection = {
  eyebrow: 'Skills orrery',
  title: 'Tools in motion, not in a checklist.',
  copy:
    'A precision 3D mechanical armillary orbiting through the stack I build with daily — drag to inspect, filter by layer, or click any node to explore where it ships in production.',
};

export const skillRings = [
  {
    id: 'backend',
    label: 'Backend',
    note: 'Low-latency REST APIs, async Python workflows, and modular TypeScript services.',
    radius: 1.55,
    color: '#ff9f43',
    speed: 0.24,
    direction: 1,
    tiltX: 0.12,
    tiltZ: -0.05,
    items: [
      {
        name: 'Python',
        slug: 'python',
        summary: 'Primary backend language powering FastAPI services, automation, and AI agents.',
      },
      {
        name: 'FastAPI',
        slug: 'fastapi',
        summary: 'Production REST APIs for admission workflows, POS billing, and LLM apps.',
      },
      {
        name: 'Node.js',
        slug: 'nodejs',
        summary: 'JavaScript runtime for API services, tooling, and real-time event flows.',
      },
      {
        name: 'NestJS',
        slug: 'nestjs',
        summary: 'Structured modular TypeScript architecture for scalable backend APIs.',
      },
      {
        name: 'Bun',
        slug: 'bun',
        summary: 'Ultra-fast JS/TS runtime, bundler, and package manager for modern services.',
      },
    ],
  },
  {
    id: 'web',
    label: 'Web',
    note: 'Interactive React & Next.js interfaces with typed end-to-end contracts.',
    radius: 2.4,
    color: '#ff5e57',
    speed: 0.19,
    direction: -1,
    tiltX: -0.13,
    tiltZ: 0.08,
    items: [
      {
        name: 'React',
        slug: 'react',
        summary: 'Modular UIs including multi-section institutional admission forms and dashboards.',
      },
      {
        name: 'JavaScript',
        slug: 'javascript',
        summary: 'Interactive browser interfaces, WebRTC/WebSocket clients, and full-stack glue.',
      },
      {
        name: 'TypeScript',
        slug: 'typescript',
        summary: 'Typed interfaces and contracts across frontend apps and backend APIs.',
      },
      {
        name: 'Next.js',
        slug: 'nextjs',
        summary: 'App Router static & hybrid React apps with SEO metadata and fast loads.',
      },
      {
        name: 'Express',
        slug: 'express',
        summary: 'Lightweight Node.js HTTP routing and middleware for backend services.',
      },
    ],
  },
  {
    id: 'containers',
    label: 'Containers',
    note: 'Reproducible builds, cluster orchestration, and versioned Helm releases.',
    radius: 3.22,
    color: '#38bdf8',
    speed: 0.15,
    direction: 1,
    tiltX: 0.11,
    tiltZ: 0.11,
    items: [
      {
        name: 'Docker',
        slug: 'docker',
        summary: 'Containerized services for consistent dev-to-production deployment parity.',
      },
      {
        name: 'Kubernetes',
        slug: 'kubernetes',
        summary: 'Container orchestration and resilient workload scaling in production.',
      },
      {
        name: 'Helm',
        slug: 'helm',
        summary: 'Versioned Kubernetes chart packaging for repeatable cluster deployments.',
      },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud',
    note: 'Production AWS hosting, IAM/VPC/S3 security, and Linux operations.',
    radius: 4.0,
    color: '#ffd166',
    speed: 0.12,
    direction: -1,
    tiltX: -0.14,
    tiltZ: -0.08,
    items: [
      {
        name: 'AWS',
        slug: 'aws',
        summary: 'Production EC2 hosting, IAM, VPC, and S3 policy management.',
      },
      {
        name: 'Linux',
        slug: 'linux',
        summary: 'Server administration, shell automation, and production troubleshooting.',
      },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    note: 'Relational integrity and indexed document stores built for real traffic.',
    radius: 4.78,
    color: '#34d399',
    speed: 0.1,
    direction: 1,
    tiltX: 0.13,
    tiltZ: -0.09,
    items: [
      {
        name: 'PostgreSQL',
        slug: 'postgresql',
        summary: 'Relational backbone for live admission cycles and multi-shop billing.',
      },
      {
        name: 'MongoDB',
        slug: 'mongodb',
        summary: 'Indexed document storage for Quiz App and LangGraph roadmap state.',
      },
      {
        name: 'MySQL',
        slug: 'mysql',
        summary: 'Structured SQL querying, schemas, and transactional backend data.',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    note: 'Agentic LLM orchestration, Model Context Protocol tools, and retrieval pipelines.',
    radius: 5.56,
    color: '#b98cff',
    speed: 0.08,
    direction: -1,
    tiltX: -0.12,
    tiltZ: 0.1,
    items: [
      {
        name: 'Gemini',
        slug: 'gemini',
        summary: 'LLM reasoning chains orchestrated with LangGraph and MCP.',
      },
      {
        name: 'MCP',
        slug: 'mcp',
        summary: 'Model Context Protocol tool integrations for agentic LLM workflows.',
      },
      {
        name: 'RAG',
        slug: 'rag',
        summary: 'Retrieval-Augmented Generation pipelines grounding LLM answers in real data.',
      },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    note: 'Infrastructure as Code, source control hygiene, and automated CI/CD releases.',
    radius: 6.36,
    color: '#fb7185',
    speed: 0.065,
    direction: 1,
    tiltX: 0.1,
    tiltZ: 0.07,
    items: [
      {
        name: 'Terraform',
        slug: 'terraform',
        summary: 'Infrastructure as Code provisioning repeatable cloud environments.',
      },
      {
        name: 'Jenkins',
        slug: 'jenkins',
        summary: 'Automated CI/CD build, test, and release pipelines.',
      },
      {
        name: 'Git',
        slug: 'git',
        summary: 'Version control hygiene, clean branching, and collaborative reviews.',
      },
      {
        name: 'GitHub',
        slug: 'github',
        summary: 'Repository collaboration, PR reviews, and release workflows.',
      },
      {
        name: 'GitHub Actions',
        slug: 'github_actions',
        summary: 'Automated build, test, and production deployment pipelines.',
      },
    ],
  },
];

export const skillCategories = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    label: 'Backend',
    items: ['FastAPI', 'NestJS', 'REST APIs', 'Async Programming', 'WebSockets', 'WebRTC', 'Node.js', 'Express', 'Bun'],
  },
  {
    label: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML', 'CSS'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    label: 'AI Tech Stack',
    items: ['RAG', 'Prompt Engineering', 'Model Context Protocol (MCP)', 'LLM Integration (OpenAI, Gemini)'],
  },
  {
    label: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Kubernetes', 'Helm', 'Terraform', 'GitHub Actions', 'Jenkins'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'Linux'],
  },
];

export const experienceSection = {
  eyebrow: 'Experience',
  title: 'Where the work actually happened.',
  copy:
    'Three roles, one thread: owning backend systems end-to-end — from local development through CI/CD to production cloud deployment.',
};

export const experiences = [
  {
    role: 'Technical Development Intern',
    company: 'ClosedCircuit AI Pvt Ltd',
    period: 'Nov 2026 – Present',
    mode: 'Remote',
    highlights: [
      'Own projects end-to-end, taking applications from development through to cloud deployment.',
      'Develop and maintain scalable REST API web services with clean, well-structured architecture.',
      'Build real-time communication features using WebRTC and WebSocket connections for low-latency, live interaction.',
      'Design and develop management systems and real-time applications that support day-to-day operations.',
      'Work with cloud technologies to deploy, host and run production applications.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Durozen Technologies',
    period: 'April 2026 – Nov 2026',
    mode: 'Hybrid',
    highlights: [
      'Developed static websites and backend-powered applications, turning ideas into scalable digital solutions.',
      'Built high-performance FastAPI services with clean RESTful architecture; handled deployment, production maintenance and backend workflow optimization.',
      'Managed AWS IAM, VPC and S3 policies and provisioned infrastructure using Infrastructure as Code (IaC) tools.',
      'Automated build, test and deployment with CI/CD pipelines (GitHub Actions) for reliable, repeatable production releases.',
      'Delivered billing and stock-tracking systems for multi-shop businesses, owning the work from backend APIs through to deployment.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Way2Skills',
    period: 'Jan 2025 – April 2026',
    mode: 'Remote',
    highlights: [
      'Built low-latency, async FastAPI services with clean RESTful API design and a strong architectural structure.',
      'Contributed across the full product lifecycle: design, implementation, testing, optimization and CI/CD deployment.',
      'Wrote clean, modular and maintainable backend code following RESTful design principles and a clear layered architecture.',
      'Optimized API performance and reliability so services stayed fast and stable under real usage.',
    ],
  },
];

export const credentialsSection = {
  eyebrow: 'Education & credentials',
  title: 'The paper trail behind the keyboard.',
  copy:
    'Formal education, certifications, and the one global hackathon win that still lives rent-free in my head.',
};

export const education = [
  {
    institution: 'Kongunadu College of Engineering & Technology',
    credential: 'B.E., Computer Science and Engineering',
    period: '2022 – 2026',
    detail: 'CGPA: 7.9 / 10.0',
  },
  {
    institution: 'Sri Vani Matric. Hr. Sec. School',
    credential: 'HSC & SSLC',
    period: 'HSC: 2021–2022 · SSLC: 2019–2020',
    detail: 'HSC Computer Science: 85.6% · SSLC: 79%',
  },
];

export const certifications = [
  'Postman — API Fundamentals',
  'Microsoft — Azure Fundamentals (AZ-900)',
  'Guvi — Python Zero to Hero',
  'Guvi — ML 101',
  'MongoDB — ICT Academy',
  'Kaggle — Pandas',
  'Kaggle — Intro to Deep Learning',
];

export const achievements = [
  {
    title: 'Winner — HACK $ DAY',
    detail: 'A global hackathon by 0xDay.',
  },
];

export const liveSystemsSection = {
  eyebrow: 'Live systems & deployments',
  title: 'Production work that had to stay calm.',
  copy:
    'Systems built for real users, institutional workflows, billing operations, and deployment paths where reliability matters more than the demo glow.',
};

export const liveSystems = [
  {
    name: 'Admission Portal',
    role: 'Full-Stack Developer',
    status: 'Live',
    href: 'https://admission.kongunadu.ac.in/',
    summary:
      'Designed and deployed a scalable digital admission management system used during official institutional admission cycles.',
    highlights: [
      'Built modular ReactJS multi-section forms integrated with FastAPI and PostgreSQL.',
      'Implemented JWT authentication, structured validation, RESTful APIs, and workflow automation.',
      'Shipped a reliable production platform for real admission operations.',
    ],
    stack: ['ReactJS', 'FastAPI', 'PostgreSQL', 'JWT', 'REST APIs'],
    flow: ['ReactJS forms', 'FastAPI APIs', 'JWT validation', 'PostgreSQL'],
  },
  {
    name: 'DuroPOS (Billing & Tracking System)',
    role: 'Full-Stack Developer',
    status: 'Production',
    summary:
      'Built a scalable POS billing and stock tracking system using FastAPI, React Native, PostgreSQL and AWS EC2, with optimized REST APIs for billing and centralized multi-shop administration.',
    highlights: [
      'Delivered billing and inventory flows with FastAPI, React Native, PostgreSQL, and AWS EC2.',
      'Improved backend performance through API optimization for faster billing operations.',
      'Set up GitHub Actions CI/CD pipelines for automated, reliable production deployment.',
    ],
    stack: ['FastAPI', 'React Native', 'PostgreSQL', 'AWS EC2', 'GitHub Actions'],
    flow: ['React Native POS', 'FastAPI services', 'PostgreSQL stock', 'AWS EC2 deploy'],
  },
];

export const projectsSection = {
  eyebrow: 'Project logs',
  title: 'Things I built while following the thread.',
  copy:
    'A mix of live systems, backend-heavy products, and experiments where curiosity turned into architecture, automation, and practical delivery.',
};

export const projects = [
  {
    title: 'CHATSEC SOC Agent',
    copy:
      'Automated SOC workflows with Wazuh SIEM, event correlation, cloud log aggregation, and backend orchestration for threat detection and response.',
    tags: ['Python', 'FastAPI', 'Wazuh', 'LLaMA'],
    href: 'https://github.com/Sachinn-p/CHATSEC-SOC-Agent',
  },
  {
    title: 'Quiz App',
    copy:
      'Built real-time FastAPI services with ReactJS using async programming and optimized MongoDB queries. Integrated the GPT-OSS-120B LLM via SDK and prompt engineering for adaptive question generation.',
    tags: ['FastAPI', 'ReactJS', 'MongoDB', 'GPT-OSS-120B'],
    href: 'https://github.com/Sachinn-p/Quiz_App',
  },
  {
    title: 'Roadmap Generation Tool',
    copy:
      'Developed FastAPI services on MongoDB with efficient indexing and document-oriented data design. Built agentic workflow orchestration with LangGraph and Model Context Protocol (MCP), chaining Gemini-powered reasoning steps for context-aware academic recommendations.',
    tags: ['FastAPI', 'MongoDB', 'LangGraph', 'MCP', 'Gemini'],
    href: 'https://github.com/Sachinn-p/Roadmap_GENAI',
  },
];

export const terminalSection = {
  eyebrow: 'Terminal',
  title: 'If you want the short version, ask the shell.',
  copy: 'The polished answer is fine. The command-line answer is usually more honest.',
};

export const terminalLines = [
  '$ whoami -> sachinn_p -- backend-focused software engineer',
  '$ cat role.txt -> technical development intern @ ClosedCircuit AI Pvt Ltd',
  '$ cat interests.txt -> FastAPI services, AWS infra, CI/CD, LLM-powered apps',
  '$ ls ./skills -> python/ fastapi/ react/ postgres/ aws/ docker/ kubernetes/ terraform/',
  `$ echo $MOTTO -> "${siteMeta.motto}"`,
  `$ ping ${siteMeta.email} -> connection established [ok]`,
];

export const footerLinks = [
  { href: siteMeta.github, label: 'GitHub', rel: 'me' },
  { href: siteMeta.linkedin, label: 'LinkedIn', rel: 'me' },
  { href: `mailto:${siteMeta.email}`, label: 'Email' },
];
