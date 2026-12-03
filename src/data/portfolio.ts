export const profile = {
  name: 'Chhavi Totla',
  role: 'AI Engineer & Full-Stack Developer @ SVNIT Surat',
  location: 'Surat, India',
  timezone: 'Asia/Kolkata',
  email: 'totlachhavi@gmail.com',
  resume: '/Chhavi.pdf',
  github: 'https://github.com/chhavitotla',
  linkedin: 'https://www.linkedin.com/in/chhavi-totla-332176305',
  photo: '/mid-debug.jpg',
  photoAlt: 'A cat silhouetted against Chhavi Totla\'s laptop full of code, mid-debug',
};

const certificates = {
  solnce: 'https://solnceenergy-my.sharepoint.com/:b:/r/personal/dhara_tarwadi_solnceenergy_com/Documents/Attachments/Internship_Certificate...pdf?d=w201ec5cdc6d54a9e9736dc76de557421&csf=1&web=1&e=HLWBhl',
};

export type ExperienceItem = {
  company: string;
  role: string;
  location?: string;
  period: string;
  points: { title: string; body: string }[];
  stack: string[];
  certificate?: string;
  current?: boolean;
  teaser?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: 'Buyhatke Internet Private Limited',
    role: 'SDE Intern',
    period: 'Jan 2027 onwards',
    current: true,
    teaser: 'Working on backend systems and architecture. More details soon.',
    points: [],
    stack: ['Backend', 'System Architecture'],
  },
  {
    company: 'Solnce Energy',
    role: 'Software Engineering Intern',
    location: 'Surat, India',
    period: 'Apr 2026 to Jun 2026',
    points: [
      { title: 'Multi-Agent Conversational AI', body: 'Architected a multi-agent conversational AI system with LangGraph and Gemini, orchestrating 12 specialized nodes across a supervisor-routed graph across WhatsApp, web, and mobile app.' },
      { title: 'Hybrid RAG Pipeline', body: 'Engineered dense and sparse retrieval with Pinecone and BM25, reranking, confidence-gated synthesis, deterministic guardrails, and rate limiting.' },
      { title: 'Full-Stack Development', body: 'Built 5+ full-stack admin panel pages using Next.js, Node.js, Express, and MySQL with secure REST APIs and database-integrated workflows.' },
    ],
    stack: ['LangGraph', 'Gemini', 'Pinecone', 'BM25', 'LangSmith', 'Next.js', 'Node.js', 'MySQL'],
    certificate: certificates.solnce,
  },
  {
    company: 'Cheesecake Mills',
    role: 'Web Developer',
    location: 'Remote',
    period: 'Feb 2026 to Mar 2026',
    points: [
      { title: 'Production Website Frontend', body: 'Designed and deployed a production website using React, TypeScript, and Tailwind CSS with strong Lighthouse performance, SEO, and best-practice scores.' },
      { title: 'Responsive & Accessible UI', body: 'Engineered a mobile-first UI with accessible component design and cross-device testing.' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    company: 'Apna College',
    role: 'Teaching Assistant — DSA/C++',
    location: 'Remote',
    period: 'Aug 2025 to Sep 2025',
    points: [
      { title: 'Query Resolution', body: 'Resolved 100+ coding queries in data structures and algorithms, strengthening mastery of recursion, dynamic programming, and graph theory.' },
      { title: 'Student Mentorship', body: 'Mentored 30+ students in competitive programming and debugging.' },
    ],
    stack: ['C++', 'DSA', 'Algorithms', 'Dynamic Programming', 'Graph Theory'],
  },
];

export type Pipeline = string[][];
export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  github: string;
  demo?: string;
  pipeline?: Pipeline;
};

export const projects: Project[] = [
  {
    title: 'ChefMate',
    subtitle: 'Full-stack AI meal planning system',
    description: 'An intelligent meal planning platform leveraging hybrid retrieval and a multi-agent LangGraph architecture to deliver personalized, constraint-aware recipe recommendations.',
    highlights: ['Hybrid retrieval with deterministic filtering and semantic search.', 'LangGraph-based planning for nutrition scoring, pantry balancing, and iterative refinement.', 'Production-grade validation, Redis rate limiting, and fallback-safe orchestration.'],
    stack: ['FastAPI', 'Next.js', 'MongoDB', 'FAISS', 'LangGraph', 'Redis', 'Pydantic', 'Zod'],
    github: 'https://github.com/chhavitotla',
    pipeline: [['query'], ['retrieve'], ['plan'], ['recipe']],
  },
  {
    title: 'PocketCafe',
    subtitle: 'Full-stack AI coffee ordering platform',
    description: 'A full-stack AI web platform with secure JWT authentication, customizable coffee configurations, and a four-stage RAG pipeline.',
    highlights: ['React, Node.js, Express, MongoDB, and Python with protected routes and persistent order storage.', 'Hybrid retrieval → allergy safety filter → relevance reranking → LLM synthesis.', 'JWT authentication, bcrypt password hashing, and protected route rejection.'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Python', 'LangChain', 'FAISS', 'Gemini', 'JWT'],
    github: 'https://github.com/chhavitotla',
    pipeline: [['order'], ['retrieve'], ['safety'], ['recommend']],
  },
  {
    title: 'CramIt',
    subtitle: 'RAG-powered academic assistant for PDFs',
    description: 'Automates academic PDF processing into structured notes, flashcards, and real-time Q&A using Retrieval-Augmented Generation.',
    highlights: ['Python, LangChain, and Ollama for notes, flashcards, and PDF Q&A.', 'Node.js + Express backend with MongoDB persistence.', 'Validated on 15+ PDFs with measurable preparation-time improvements.'],
    stack: ['Python', 'LangChain', 'Ollama', 'Node.js', 'Express.js', 'MongoDB', 'RAG'],
    github: 'https://github.com/chhavitotla',
    pipeline: [['pdf'], ['chunk'], ['retrieve'], ['answer']],
  },
  {
    title: 'ResuMate',
    subtitle: 'GenAI resume reviewer & optimizer',
    description: 'A modular GenAI chatbot that analyzes resumes and delivers tailored feedback for structure, language, and keyword optimization.',
    highlights: ['Prompt-based logic for contextual resume critique.', 'Analyzed 20+ resumes across technical and product roles.', 'Modular review stages for clearer, actionable feedback.'],
    stack: ['Python', 'LangChain', 'Streamlit', 'Ollama', 'GenAI'],
    github: 'https://github.com/chhavitotla',
  },
  {
    title: 'MindBloom',
    subtitle: 'Personal project',
    description: 'A personal project exploring a new product idea.',
    highlights: ['Repository link provided on GitHub.', 'Details can be expanded as the project develops.'],
    stack: ['GitHub'],
    github: 'https://github.com/chhavitotla/mindbloom',
  },
  {
    title: 'Machine Learning',
    subtitle: 'Interactive machine-learning visualizations',
    description: 'A zero-to-hero machine-learning repository where each concept is an interactive, dependency-free HTML visualization.',
    highlights: ['Runs directly in a browser with no server or setup.', 'Uses sliders, steps, and annotations to make ML concepts easier to explore.', 'Covers machine-learning foundations in a visual, interview-friendly format.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Machine Learning'],
    github: 'https://github.com/chhavitotla/machine-learning',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C++', 'C', 'JavaScript', 'TypeScript', 'SQL'] },
  { group: 'Frameworks', items: ['React.js', 'Next.js', 'FastAPI', 'Node.js', 'Express.js', 'LangChain', 'LangGraph', 'LangSmith'] },
  { group: 'AI & Vector Tools', items: ['Google Gemini', 'Pinecone', 'FAISS', 'Pydantic', 'Zod', 'BM25'] },
  { group: 'Databases & Infra', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Git', 'Postman'] },
];

export const expertise: { title: string; body: string }[] = [
  { title: 'Gen-AI Development', body: 'RAG, agentic pipelines, LLM integration, prompt engineering' },
  { title: 'Full-Stack Development', body: 'End-to-end application development with accessible UI' },
  { title: 'Backend & Scalable Systems', body: 'Backend services, scalable system architecture and performance optimization' },
];

export const achievements: { title: string; body: string; link?: string }[] = [
  { title: 'Smart India Hackathon 2025 — National Finalist', body: 'Selected among the top teams nationally for India\'s largest government-led hackathon.' },
  { title: 'LeetCode Contest Rating — 1648', body: 'Peak contest rating of 1648, ranking in the top 17.5%.' },
  { title: 'Technical Writing — 2,500+ Impressions', body: 'Authored technical and techno-philosophical articles on Medium.' },
];

export const leadership: { role: string; org: string; body: string }[] = [
  { role: 'Executive Member', org: 'Association for Computing Machinery (ACM)', body: 'Led Hour of Code sessions across schools and classrooms, introducing 150+ students to programming.' },
  { role: 'Executive Member', org: 'Google Developer Student Club (GDGC)', body: 'Initiated and led workshops on web development and machine learning basics.' },
  { role: 'Career Mentor', org: 'Career Mentorship', body: 'Mentored chemical engineering students on building software careers and preparing for software opportunities.' },
];
