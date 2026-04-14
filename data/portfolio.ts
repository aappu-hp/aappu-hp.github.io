export const personalInfo = {
  name:       'Appu H P',
  role:       'AI/ML Engineer',
  tagline:    'Building intelligent systems with Python, AI agents & cloud tech.',
  email:      'appuhp9844@gmail.com',
  phone:      '+919686120820',
  location:   'Hassan, Karnataka',
  github:     'https://github.com/aappu-hp',
  linkedin:   'https://www.linkedin.com/in/appuhp9686/',
  twitter:    'https://x.com/hp__appu',       
  resumeUrl:  'https://drive.google.com/file/d/1ZIxnL4cCsLpYFxWREboIxPdOBh_3JIdW/view?usp=sharing',
}

export const about = {
  bio: "CS graduate from Malnad College of Engineering, currently working as a Machine Learning Engineer at 8byte.ai — building AI solutions for private equity and credit risk in the finance domain. Passionate about LLMs, model deployment, and solving real-world problems with Python and cloud infrastructure.",
  currentFocus: [
    'Building AI agents & RAG systems',
    'Contributing to open source (cognee)',
    'Exploring LLM deployment & inference',
  ],
  stats: [
    { label: 'GPA',       value: '9.38' },
    { label: 'Yrs Exp',   value: '1+'   },
    { label: 'Projects',  value: '6+'   },
  ],
}

// Add / remove skills here — each file becomes a node in the tree UI
export const skillsTree = [
  {
    folder: 'ai-ml',
    files:  ['litellm', 'langchain', 'lancedb', 'vespa'],
  },
  {
    folder: 'cloud-devops',
    files:  ['azure', 'aws', 'docker', 'redis', 'azure-devops'],
  },
  {
    folder: 'languages',
    files:  ['python', 'flask'],
  },
  {
    folder: 'tools',
    files:  ['git', 'linux', 'firebase'],
  },
]

export const experience = [
  {
    hash:     'a3f2c1d',
    company:  '8byte.ai',
    location: 'Bengaluru, Karnataka · On-site',
    period:   'Sep 2025 – Present',
    current:  true,
    roles: [
      { title: 'Machine Learning Engineer', type: 'Full-time', period: 'Sep 2025 – Present' },
    ],
    description: 'Building end-to-end AI solutions for private equity investors and credit risk assessment in the finance domain. Built AI agents for automated financial report creation and generation. Work spans parsing pipelines for financial documents, LLM integration via LiteLLM, model deployment on Azure AI Foundry and Azure VMs, model serving with Modal, and vector search with Vespa.',
    tags: ['FastAPI', 'LiteLLM', 'Azure AI Foundry', 'Modal', 'Vespa', 'Redis', 'RabbitMQ', 'AWS', 'Azure VM'],
  },
  {
    hash:     'd7e9b2f',
    company:  'Employability.Life',
    location: 'Remote',
    period:   'May 2024 – Sep 2024',
    current:  false,
    roles: [
      { title: 'Experiential Learner', type: '', period: 'May 2024 – Sep 2024' },
    ],
    description: 'Gained hands-on experience with Azure DevOps and Microsoft Azure services, applying real-time problem-solving techniques. Enhanced team collaboration through Docker and Git, improving project workflow efficiency.',
    tags: ['Azure DevOps', 'Microsoft Azure', 'Docker', 'Git'],
  },
  {
    hash:     'f3c1a8e',
    company:  'Crystallize Technologies',
    location: '',
    period:   'Oct 2023 – Nov 2023',
    current:  false,
    roles: [
      { title: 'Web Developer Intern', type: 'Internship', period: 'Oct 2023 – Nov 2023' },
    ],
    description: 'Developed responsive, user-friendly web applications using HTML, CSS, and JavaScript. Designed and implemented a college website demonstrating strong front-end development and UI/UX design skills.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
]

export const education = [
  {
    degree:      'B.E. in Computer Science and Engineering',
    institution: 'Malnad College Of Engineering, Hassan',
    period:      'Nov 2021 – May 2025',
    grade:       'GPA: 9.38',
  },
  {
    degree:      'PUC (Class 12)',
    institution: 'Sujala PU College, Hassan',
    period:      'June 2019 – July 2021',
    grade:       '',
  },
]

export const projects = [
  {
    name:        'mlfit',
    title:       'mlfit',
    description: 'Hardware-aware LLM advisor that analyses your RAM, VRAM, and CPU specs then recommends which models will actually run well on your machine — with smart quantization and multi-provider support.',
    tags:        ['Python', 'LLM', 'Hardware Profiling', 'CLI'],
    github:      'https://github.com/aappu-hp/mlfit',
    wip:         true,
  },
  {
    name:        'WebMind',
    title:       'WebMind',
    description: 'Browser-controlling research agent that navigates the real web like a human, powered by Gemini — returning deeper, verified, trustworthy answers.',
    tags:        ['Python', 'Gemini', 'Browser Automation', 'AI Agent'],
    github:      'https://github.com/aappu-hp/WebMind',
    wip:         true,
  },
  {
    name:        'NovaCite',
    title:       'NovaCite',
    description: 'RAG system for Malnad College of Engineering providing real-time access to faculty information and college circulars via intelligent semantic search.',
    tags:        ['Python', 'LangChain', 'LangGraph', 'LanceDB', 'Gemini', 'RAG'],
    github:      'https://github.com/aappu-hp/NovaCite',
    wip:         false,
  },
  {
    name:        'DeepScan',
    title:       'DeepScan',
    description: 'Extensible web app security scanner with async crawling and plugin-driven vulnerability detection — XSS, SQL injection, and sensitive data exposure checks.',
    tags:        ['Python', 'aiohttp', 'BeautifulSoup4', 'Security', 'AsyncIO'],
    github:      'https://github.com/aappu-hp/DeepScan',
    wip:         false,
  },
  {
    name:        'Multi-Model_LLM_Chat_Service',
    title:       'Multi-Model LLM Chat',
    description: 'FastAPI service routing prompts to multiple open-source LLMs (Gemma3, TinyLlama) via a unified API endpoint with latency and token performance tracking.',
    tags:        ['Python', 'FastAPI', 'LangChain', 'Ollama', 'LLM'],
    github:      'https://github.com/aappu-hp/Multi-Model_LLM_Chat_Service',
    wip:         false,
  },
  {
    name:        'College_management_system',
    title:       'Campus Revo',
    description: 'College management system with student portal and staff login — responsive front-end with clean HTML/CSS and cross-browser compatibility.',
    tags:        ['HTML', 'CSS', 'JavaScript'],
    github:      'https://github.com/aappu-hp/College_management_system',
    wip:         false,
  },
]
