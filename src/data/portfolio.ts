export interface LanguageStat {
  name: string;
  pct: number;
  color: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  hook: string;
  desc: string;
  tech: string[];
  languages: LanguageStat[];
  repoUrl: string;
  liveUrl?: string;
  visualType: 'converso' | 'evaluation' | 'inventory' | 'job-tracker' | 'meeting';
  tiltClass: string;
}

export interface LedgerItem {
  name: string;
  desc: string;
  tag: string;
  url?: string;
  linkLabel?: string;
}

export interface ExperienceContainer {
  name: string;
  status: 'Running' | 'Exited (0)';
  accent: 'hazard' | 'flare' | 'steel';
  metric: string;
  label: string;
  fillPct: number;
}

export interface ExperienceItem {
  id: string;
  slug: string;
  company: string;
  role: string;
  period: string;
  location: string;
  statusLabel: string;
  isCurrent: boolean;
  takeaway: string;
  summary: string;
  bullets: string[];
  skills: string[];
  containers: ExperienceContainer[];
}

export interface EducationItem {
  degree: string;
  school: string;
  location: string;
  period: string;
  score: string;
  containerName: string;
}

export interface ToolkitItem {
  name: string;
  context: string;
}

export interface ToolkitColumn {
  title: string;
  subtitle: string;
  swatch: 'hazard' | 'manila' | 'steel';
  items: ToolkitItem[];
}

export interface WritingItem {
  date: string;
  title: string;
  topic: string;
  url: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  note: string;
}

export interface NavSection {
  id: string;
  label: string;
  shortLabel: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'work', label: 'FIELD WORK', shortLabel: 'WORK' },
  { id: 'experience', label: 'DEPLOYMENTS', shortLabel: 'EXP' },
  { id: 'trading', label: 'TRADING DESK', shortLabel: 'TRADE' },
  { id: 'stack', label: 'TOOLKIT', shortLabel: 'KIT' },
  { id: 'off-duty', label: 'WRITING', shortLabel: 'NOTES' },
  { id: 'contact', label: 'CONTACT', shortLabel: 'MAIL' },
];

export interface ResumeDoc {
  id: 'developer' | 'trader';
  label: string;
  shortLabel: string;
  roleTag: string;
  fileName: string;
  url: string;
  sizeLabel: string;
  highlights: string;
}

export const RESUMES: ResumeDoc[] = [
  {
    id: 'developer',
    label: 'Developer Resume',
    shortLabel: 'DEV CV',
    roleTag: 'TECHNICAL / SWE',
    fileName: 'Jitesh_Borse_Developer_Resume.pdf',
    url: '/resumes/Jitesh_Borse_Developer_Resume.pdf',
    sizeLabel: '94 KB · PDF',
    highlights: 'MERN, Next.js, FastAPI, LangChain/RAG, RLHF & SFT @ Ethara AI, HashedBit',
  },
  {
    id: 'trader',
    label: 'Trader Resume',
    shortLabel: 'TRADER CV',
    roleTag: 'FOREX / XAUUSD',
    fileName: 'Jitesh_Borse_Trader_Resume.pdf',
    url: '/resumes/Jitesh_Borse_Trader_Resume.pdf',
    sizeLabel: '70 KB · PDF',
    highlights: 'Forex & Gold (XAUUSD), M1–M15 SMC/FVG, MT5, Prop-Firm & Futures',
  },
];

export const PROFILE = {
  brandShort: 'JITESH',
  brandTag: 'DEV·TRADER',
  fullName: 'Jitesh Borse',
  location: 'Pune, India',
  email: 'jitesh.borse007@gmail.com',
  domain: 'https://www.jiteshborse.me/',
  photoUrl:
    'https://image2url.com/r2/default/images/1769503442599-fa607461-3407-4adb-b139-9262c38e313e.jpeg',
  headlineStack: ['FULL-STACK', 'DEV &', 'TRADER'],
  leadHighlight: 'code meets markets',
  bio: 'MCA student at MIT World Peace University (8.08 CGPA) & Ex-LLM Post Training Intern at Ethara AI. By day I build MERN, TypeScript, and RAG/LLM systems; during market hours I trade Forex & Gold (XAUUSD) across prop-firm accounts using structured price action.',
  statusLines: [
    'Shipping AI apps & trading XAUUSD / FX from Pune …',
    'Building scalable MERN & RAG pipelines …',
    'Writing on markets, AI refactoring & kernel security …',
  ],
};

export const SOCIALS: SocialLink[] = [
  {
    name: 'GitHub',
    handle: 'github.com/jiteshborse',
    url: 'https://github.com/jiteshborse',
    note: '19+ public repos · Full-stack, AI & quant tools',
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/jiteshborse8083',
    url: 'https://www.linkedin.com/in/jiteshborse8083/',
    note: 'Engineering experience, MIT-WPU & HackMIT’25',
  },
  {
    name: 'X (Twitter)',
    handle: '@jitesh_borse_',
    url: 'https://x.com/jitesh_borse_',
    note: 'FX/Gold setups, prop-firm updates & systems takes',
  },
  {
    name: 'Substack',
    handle: 'substack.com/@jiteshborse',
    url: 'https://substack.com/@jiteshborse',
    note: 'Essays on trading psychology, macro & AI engineering',
  },
  {
    name: 'Reddit',
    handle: 'u/jitesh_borse_',
    url: 'https://www.reddit.com/user/jitesh_borse_/',
    note: 'r/Forex, r/XAUUSD, r/linux & r/SoftwareEngineering',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'converso',
    title: 'Converso',
    badge: 'AI SAAS · NEXT.JS',
    hook: 'Real-time voice AI tutoring platform with custom companions & metered billing.',
    desc: 'Built an AI-powered SaaS learning platform delivering real-time, voice-driven educational sessions through interactive AI tutors. Powered by Next.js, Supabase persistence, Clerk authentication, and subscription tiering.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Clerk', 'Tailwind CSS'],
    languages: [
      { name: 'TypeScript', pct: 91.4, color: '#3178c6' },
      { name: 'CSS', pct: 6.2, color: '#563d7c' },
      { name: 'JavaScript', pct: 2.4, color: '#f1e05a' },
    ],
    repoUrl: 'https://github.com/jiteshborse/converso',
    visualType: 'converso',
    tiltClass: 'tilt-neg-1',
  },
  {
    id: 'candidate-eval',
    title: 'AI-Based Candidate Evaluation',
    badge: 'GENAI · ATS ENGINE',
    hook: 'AI-powered ATS using NLP for resume parsing, skill extraction & candidate ranking.',
    desc: 'Built a full-stack recruitment and evaluation platform featuring NLP-based resume parsing, automated skill extraction, AI job matching, analytics dashboards, and PDF report generation.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'FastAPI', 'REST APIs'],
    languages: [
      { name: 'JavaScript', pct: 68.5, color: '#f1e05a' },
      { name: 'Python', pct: 22.0, color: '#3572A5' },
      { name: 'CSS/HTML', pct: 9.5, color: '#563d7c' },
    ],
    repoUrl: 'https://github.com/jiteshborse/ai-based-candidate-evaluation-system',
    visualType: 'evaluation',
    tiltClass: 'tilt-pos-1',
  },
  {
    id: 'smart-inventory',
    title: 'Smart Inventory System',
    badge: 'FULL STACK · PREDICTIVE',
    hook: 'Role-based Admin, Manager & Employee portals with sales forecasting analytics.',
    desc: 'Engineered a role-based inventory, supplier, and sales management system combining a PHP/MySQL backend with dedicated Admin, Manager, and Employee portals plus Python-powered sales forecasting and business insights.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Python'],
    languages: [
      { name: 'PHP', pct: 48.2, color: '#4F5D95' },
      { name: 'Python', pct: 26.8, color: '#3572A5' },
      { name: 'CSS/HTML', pct: 25.0, color: '#563d7c' },
    ],
    repoUrl: 'https://github.com/jiteshborse/smart-inventory',
    visualType: 'inventory',
    tiltClass: 'tilt-neg-2',
  },
  {
    id: 'ai-job-tracker',
    title: 'AI Job Tracker',
    badge: 'FULL STACK · FASTIFY',
    hook: 'Intelligent application tracker that pairs resume profiles with live job listings.',
    desc: 'Built a React and Fastify-backed tracker that matches resume keywords against live job feeds, surfaces fit gaps, and organizes application stages in one clean pipeline.',
    tech: ['React.js', 'Node.js', 'Fastify', 'REST APIs'],
    languages: [
      { name: 'JavaScript', pct: 84.0, color: '#f1e05a' },
      { name: 'CSS', pct: 11.2, color: '#563d7c' },
      { name: 'HTML', pct: 4.8, color: '#e34c26' },
    ],
    repoUrl: 'https://github.com/jiteshborse/AI-Job-Tracker',
    visualType: 'job-tracker',
    tiltClass: 'tilt-pos-2',
  },
  {
    id: 'smart-meeting',
    title: 'Smart Meeting Assistant',
    badge: 'GENAI · TYPESCRIPT',
    hook: 'AI-powered meeting intelligence turning raw transcripts into decisions & action items.',
    desc: 'Developed a TypeScript meeting intelligence application that distills long transcripts into structured summaries, owner-tagged action items, and searchable follow-up context.',
    tech: ['TypeScript', 'React', 'LLM Workflows', 'Tailwind CSS'],
    languages: [
      { name: 'TypeScript', pct: 88.6, color: '#3178c6' },
      { name: 'CSS', pct: 8.1, color: '#563d7c' },
      { name: 'HTML', pct: 3.3, color: '#e34c26' },
    ],
    repoUrl: 'https://github.com/jiteshborse/Smart-Meeting-Assistant',
    visualType: 'meeting',
    tiltClass: 'tilt-neg-1',
  },
];

export const ALSO_BUILT: LedgerItem[] = [
  {
    name: 'LotPilot',
    desc: 'Institutional-grade multi-asset position-sizing & risk engine (Forex, Metals, Crypto Perps, F&O) using Decimal.js & Vitest.',
    tag: 'QUANT · LIVE',
    url: 'https://lot-pilot-beta.vercel.app',
    linkLabel: 'Live ↗',
  },
  {
    name: 'Loopr Financial Dashboard',
    desc: 'React 19 + Express 5 + MongoDB Decimal128 financial intelligence terminal with JWT HttpOnly auth & 69/69 verified backend tests.',
    tag: 'FINTECH · LIVE',
    url: 'https://loopr-financial-dashboard.vercel.app',
    linkLabel: 'Live ↗',
  },
  {
    name: 'AI-Blogging-Assistant',
    desc: 'MERN + Gemini API content platform with automated draft generation & SEO scoring (+20% user retention).',
    tag: 'MERN + GEMINI',
    url: 'https://github.com/jiteshborse/AI-Blogging-Assistant',
    linkLabel: 'Code ↗',
  },
  {
    name: 'proxie-ffi-task',
    desc: 'Low-level Rust FFI systems exploration bridging native bindings and memory-safe interfaces.',
    tag: 'RUST · FFI',
    url: 'https://github.com/jiteshborse/proxie-ffi-task',
    linkLabel: 'Code ↗',
  },
  {
    name: "HackMIT'25 IDEATHON",
    desc: 'Led Team TECH-MITians to 3rd Place (Top 3% of 90+ teams) + 1st Appreciation Prize for "Suraksha-Path" (AI/IoT automated ambulance green corridors).',
    tag: '3RD / 90+ TEAMS',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ethara-ai',
    slug: 'ethara_ai',
    company: 'Ethara AI',
    role: 'LLM Post Training Intern',
    period: 'FEB 2026 — MAY 2026',
    location: 'Gurugram, India · Remote',
    statusLabel: 'POST-TRAINING & EVALS',
    isCurrent: false,
    takeaway: 'Good model behavior is earned in evals and clean preference data, not prompts alone.',
    summary:
      'Contributed to post-training data pipelines for Large Language Models across RLHF, Supervised Fine-Tuning (SFT), and systematic evaluation suites.',
    bullets: [
      'Built and refined RLHF and Supervised Fine-Tuning (SFT) training pipelines alongside structured LLM EVALS projects.',
      'Audited, cleaned, and optimized instruction & preference datasets to raise model response accuracy and rubric alignment.',
      'Collaborated with AI engineering teams on edge-case failure analysis and reproducible evaluation benchmarks.',
    ],
    skills: ['LLMs', 'RLHF', 'Supervised Fine-Tuning (SFT)', 'LLM Evals', 'Data Labeling', 'Generative AI'],
    containers: [
      {
        name: 'rlhf-pipeline',
        status: 'Exited (0)',
        accent: 'hazard',
        metric: 'RLHF',
        label: 'Preference alignment & reward-data curation',
        fillPct: 92,
      },
      {
        name: 'sft-datasets',
        status: 'Exited (0)',
        accent: 'flare',
        metric: 'SFT',
        label: 'Instruction fine-tuning & dataset quality',
        fillPct: 88,
      },
      {
        name: 'llm-evals',
        status: 'Exited (0)',
        accent: 'steel',
        metric: 'EVALS',
        label: 'Rubric-based benchmarking & failure audits',
        fillPct: 85,
      },
    ],
  },
  {
    id: 'hashedbit',
    slug: 'hashedbit',
    company: 'HashedBit Innovations',
    role: 'Software Developer Intern',
    period: 'FEB 2026 — JUNE 2026',
    location: 'Gurugram, India · Remote',
    statusLabel: 'FULL-STACK MERN',
    isCurrent: false,
    takeaway: 'Shipping production web apps in sprints means balancing UX speed with clean API contracts.',
    summary:
      'Contributed to the architecture and delivery of a full-stack restaurant management platform in an Agile engineering workflow.',
    bullets: [
      'Built responsive frontend workflows and feature modules for a production restaurant management platform using ReactJS and Tailwind CSS.',
      'Integrated RESTful Express/NodeJS APIs and optimized database queries for reliable, low-latency operations.',
      'Tracked sprints, bug fixes, and feature rollouts in Jira alongside cross-functional product teams.',
    ],
    skills: ['ReactJS', 'Express', 'NodeJS', 'Tailwind CSS', 'REST APIs', 'Jira'],
    containers: [
      {
        name: 'mern-platform',
        status: 'Exited (0)',
        accent: 'hazard',
        metric: 'MERN',
        label: 'End-to-end restaurant operations web app',
        fillPct: 90,
      },
      {
        name: 'api-layer',
        status: 'Exited (0)',
        accent: 'flare',
        metric: 'REST',
        label: 'Express & NodeJS service integration',
        fillPct: 84,
      },
      {
        name: 'agile-jira',
        status: 'Exited (0)',
        accent: 'steel',
        metric: 'AGILE',
        label: 'Sprint delivery & performance optimization',
        fillPct: 86,
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Application (MCA)',
    school: 'MIT World Peace University',
    location: 'Pune, India',
    period: '2024 — 2026',
    score: 'CGPA: 8.08 / 10.00',
    containerName: 'mit-wpu-mca',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    school: 'K.T.H.M. College',
    location: 'Nashik, India',
    period: '2020 — 2023',
    score: 'CGPA: 7.31 / 10.00',
    containerName: 'kthm-bca',
  },
];

export const TRADING_PROFILE = {
  title: 'Forex & Gold (XAUUSD) · Prop-Firm & Futures Trader',
  summary:
    'Discretionary price-action trader focused on Forex pairs and Gold (XAUUSD), with hands-on exposure to funded-trading environments and futures through MyFundedFutures. Built around Smart Money Concepts (SMC), liquidity, market structure, and strict drawdown discipline.',
  specs: [
    { key: 'MARKETS', value: 'Forex (EUR/USD, Majors) · Gold (XAUUSD) · Futures' },
    { key: 'TIMEFRAMES', value: 'M1 – M15 (Scalping & Intraday Execution)' },
    { key: 'PLATFORM', value: 'MetaTrader 5 (MT5) · TradingView' },
    { key: 'METHODOLOGY', value: 'Smart Money Concepts (SMC) · Liquidity Sweeps · Order Blocks · FVG · BOS / CHOCH' },
  ],
  containers: [
    {
      name: 'execution-desk',
      status: 'Running' as const,
      accent: 'hazard' as const,
      metric: 'M1–M15',
      label: 'Scalping & intraday XAUUSD/FX with defined SL & planned R:R',
      fillPct: 92,
    },
    {
      name: 'prop-firms',
      status: 'Running' as const,
      accent: 'flare' as const,
      metric: '6+ FIRMS',
      label: 'MyFundedFutures, FunderPro (Ph.1), TradeSetGo, Equity Edge, Instant Funding, Funded Squad',
      fillPct: 88,
    },
    {
      name: 'web3-ops',
      status: 'Exited (0)' as const,
      accent: 'steel' as const,
      metric: '1.5+ YRS',
      label: 'Crypto/Web3 communities, project ops, user support & digital content',
      fillPct: 85,
    },
  ],
  propFirms: [
    'MyFundedFutures (MFFU)',
    'FunderPro (Phase 1 Passed)',
    'TradeSetGo',
    'Equity Edge',
    'Instant Funding',
    'Funded Squad',
  ],
  rules: [
    'Max Drawdown Protection',
    'Consistency Rule Compliance',
    'Defined Stop-Loss & Planned Risk',
    'Payout-Cycle Discipline',
    'Repeatable Setup Execution',
  ],
  bullets: [
    'Trades Forex and XAUUSD across M1–M15 using liquidity sweeps, order blocks, Fair Value Gaps (FVG), BOS, and CHOCH confirmation.',
    'Executes on MetaTrader 5 (MT5) with pre-defined invalidation, fixed fractional risk, and zero revenge trading.',
    'Compares evaluation vs. instant-funding rule sets across futures and CFD prop firms to avoid rule violations and protect account equity.',
    'Shares macro commentary, trading psychology, and market-structure breakdowns regularly across X, Reddit, and Substack.',
  ],
};

export const TOOLKIT_COLUMNS: ToolkitColumn[] = [
  {
    title: 'ENGINEERING & UI',
    subtitle: 'what people touch',
    swatch: 'hazard',
    items: [
      { name: 'TypeScript', context: 'Converso, Smart Meeting, LotPilot' },
      { name: 'React.js / 19', context: 'HashedBit, Loopr, Job Tracker' },
      { name: 'Next.js', context: 'Converso AI SaaS' },
      { name: 'Tailwind CSS', context: 'HashedBit, Portfolio' },
      { name: 'JavaScript (ES6+)', context: 'Eval Engine, Job Tracker' },
      { name: 'HTML5 / CSS3', context: 'Core Web Stack' },
      { name: 'Material UI & Recharts', context: 'Loopr Terminal' },
    ],
  },
  {
    title: 'BACKEND, AI & DATA',
    subtitle: 'what keeps it running',
    swatch: 'manila',
    items: [
      { name: 'Node.js & Express', context: 'HashedBit, Loopr API' },
      { name: 'Fastify', context: 'AI Job Tracker' },
      { name: 'Python', context: 'Smart Inventory, AI Pipelines' },
      { name: 'LLMs · RAG · LangChain', context: 'GenAI & Meeting Apps' },
      { name: 'Prompt Eng · Claude & GPT', context: 'LLM Workflows' },
      { name: 'RLHF · SFT · Evals', context: 'Ethara AI Internship' },
      { name: 'MongoDB & Supabase', context: 'Converso, Loopr, ATS' },
      { name: 'MySQL & PHP', context: 'Smart Inventory System' },
    ],
  },
  {
    title: 'TRADING, OPS & CORE',
    subtitle: 'markets, risk & tools',
    swatch: 'steel',
    items: [
      { name: 'MetaTrader 5 (MT5)', context: 'M1–M15 Execution' },
      { name: 'SMC · FVG · BOS/CHOCH', context: 'Forex & XAUUSD' },
      { name: 'Risk & Drawdown Mgmt', context: 'Prop-Firm Rule Sets' },
      { name: 'Crypto / Web3 Ops', context: '1.5+ yrs Community & Support' },
      { name: 'Java & C++', context: 'DSA & OOP Foundations' },
      { name: 'Git · GitHub · Postman', context: 'CI & API Testing' },
      { name: 'Jira · Antigravity · n8n', context: 'Sprints & Automation' },
    ],
  },
];

export const SUBSTACK_ARTICLES: WritingItem[] = [
  {
    date: 'NOV 21',
    title: 'Trading Is a Mirror of Your Real Life',
    topic: 'Trading Psychology · Discipline',
    url: 'https://substack.com/@jiteshborse',
  },
  {
    date: 'OCT 29',
    title: 'Bitcoin at $80,000: ETF Outflows vs. Whale Accumulation',
    topic: 'Crypto Market Structure · Macro',
    url: 'https://substack.com/@jiteshborse',
  },
  {
    date: 'OCT 19',
    title: 'Linux Kernel Security: The Risks of Deferred Checksum Processing',
    topic: 'Systems · sk_buff & Isolation',
    url: 'https://substack.com/@jiteshborse',
  },
  {
    date: 'OCT 15',
    title: 'The End of Legacy Fear: What Gemini 4 Argon Means for Codebase Refactoring',
    topic: 'AI Engineering · CI/CD',
    url: 'https://substack.com/@jiteshborse',
  },
];

export const CHANNEL_FEEDS = [
  {
    channel: 'X / @jitesh_borse_',
    focus: 'Daily Forex (EUR/USD) & Gold (XAUUSD) macro notes, FunderPro evaluation progress, distributed systems breakdowns (Cloudflare WAN), and build-in-public updates.',
    url: 'https://x.com/jitesh_borse_',
  },
  {
    channel: 'Reddit / u/jitesh_borse_',
    focus: 'Active across r/Forex, r/XAUUSD, r/Daytrading, r/linux, r/SoftwareEngineering, and r/developersIndia — sharing market setups and technical deep-dives.',
    url: 'https://www.reddit.com/user/jitesh_borse_/',
  },
  {
    channel: 'Substack / @jiteshborse',
    focus: 'Long-form essays bridging financial market psychology, macro liquidity, prop-firm lessons, Linux kernel internals, and AI-assisted software architecture.',
    url: 'https://substack.com/@jiteshborse',
  },
];
