export type DisciplineFilter = 'all' | 'backend' | 'fullstack' | 'frontend';

export interface ProfileInfo {
  name: string;
  role: string;
  company: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  profileImageUrl: string;
  resumeUrl: string;
  resumeFilename: string;
  headline: string;
  summary: string;
  focusPillars: {
    label: string;
    detail: string;
  }[];
}

export interface ProofMetric {
  value: string;
  numericTarget: number;
  suffix: string;
  decimals?: number;
  label: string;
  context: string;
}

export interface ArchitectureSpecimen {
  id: string;
  tabLabel: string;
  moduleName: string;
  period: string;
  headlineMetric: string;
  headlineContext: string;
  summary: string;
  stack: string[];
  flowStages: {
    stage: string;
    detail: string;
  }[];
  deltas: {
    label: string;
    before: string;
    after: string;
    improvementPct: number;
  }[];
}

export interface ImpactPoint {
  title: string;
  metric: string;
  description: string;
}

export interface ExperienceInitiative {
  id: string;
  name: string;
  discipline: Exclude<DisciplineFilter, 'all'>;
  stack: string[];
  summaryMetric: string;
  impactPoints: ImpactPoint[];
  architectureNote: {
    challenge: string;
    solution: string;
    impact: string;
  };
}

export interface TimelineEntry {
  id: string;
  kind: 'experience' | 'education';
  organization: string;
  role: string;
  period: string;
  location: string;
  durationTag: string;
  disciplines: Exclude<DisciplineFilter, 'all'>[];
  overview: string;
  initiatives?: ExperienceInitiative[];
  impactPoints?: ImpactPoint[];
  stack?: string[];
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  organization: string;
  period: string;
  roleScope: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  stack: string[];
  excerpt: string;
  problem: string;
  engineeringApproach: {
    heading: string;
    detail: string;
  }[];
  outcomes: {
    figure: string;
    description: string;
  }[];
}

export interface SkillGroup {
  category: string;
  items: string[];
  focusNote: string;
}

export const MARQUEE_ITEMS: string[] = [
  'Java & Spring Boot',
  '20M+ Daily Kafka Events',
  'React & Strict TypeScript',
  'SSE Streaming Interfaces',
  'Microsoft Intune & CrowdStrike EDR',
  'Elasticsearch & MongoDB Optimization',
  'New Relic Latency Profiling',
  'Enterprise Security SaaS',
];

export const PROFILE: ProfileInfo = {
  name: 'Akash Soni',
  role: 'Software Engineer (Full Stack)',
  company: 'ArmorCode Inc.',
  location: 'Delhi, India',
  email: 'akashsoni888299@gmail.com',
  phone: '+91 9312255192',
  linkedin: 'https://www.linkedin.com/in/akashsoni931/',
  github: 'https://github.com/akash20122001',
  profileImageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_10.08.32_PM_7f95a84d.jpeg',
  resumeUrl: 'https://drive.google.com/file/d/1nziJE_QM6aqs4-jN5x-w3DnnZaG0cViz/view?usp=drive_link',
  resumeFilename: 'Akash_Soni_Resume.pdf',
  headline: 'Engineering high-throughput security systems and responsive interfaces.',
  summary:
    'Building enterprise security platforms at ArmorCode Inc. — from 20M+ events/day data pipelines to low-latency React/TypeScript interfaces used by Fortune 500 teams.',
  focusPillars: [
    {
      label: 'Backend & Data',
      detail: 'Java, Spring Boot, Kafka, Elasticsearch & MongoDB',
    },
    {
      label: 'Frontend & AI',
      detail: 'React, strict TypeScript & real-time SSE streaming',
    },
    {
      label: 'Education',
      detail: 'DTU (DCE) · B.Tech Software Engineering · 9.00 GPA',
    },
  ],
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '20M+',
    numericTarget: 20,
    suffix: 'M+',
    label: 'Daily Security Events Ingested',
    context: 'Kafka pipeline across Zscaler, CrowdStrike & SentinelOne',
  },
  {
    value: '95%',
    numericTarget: 95,
    suffix: '%',
    label: 'Peak API Latency Reduction',
    context: 'Listing endpoints cut from 15s to under 800ms in production',
  },
  {
    value: '80%',
    numericTarget: 80,
    suffix: '%',
    label: 'Enterprise Adoption of Anya AI',
    context: 'Sole frontend owner; time-to-first-answer reduced 30s to <3s',
  },
  {
    value: '9.00 / 10',
    numericTarget: 9.0,
    suffix: ' / 10',
    decimals: 2,
    label: 'B.Tech Software Engineering GPA',
    context: 'Delhi Technological University (DCE), Class of 2024',
  },
];

export const ARCHITECTURE_SPECIMENS: ArchitectureSpecimen[] = [
  {
    id: 'aiem',
    tabLabel: 'AIEM Pipeline',
    moduleName: 'AI Exposure Management',
    period: 'Jul 2025 – Present',
    headlineMetric: '20M+ events / day',
    headlineContext: 'Shadow-AI ingestion & EU AI Act risk classification',
    summary:
      'High-volume event ingestion and deduplication across enterprise security telemetry with per-tenant risk dashboards.',
    stack: ['Java', 'Spring Boot', 'Kafka', 'MongoDB', 'React', 'TypeScript'],
    flowStages: [
      { stage: 'Telemetry Sources', detail: 'Zscaler · CrowdStrike · SentinelOne' },
      { stage: 'Kafka Deduplication', detail: '20M+ events/day · 60%+ duplicate reduction' },
      { stage: 'Tenant Risk Engine', detail: 'EU AI Act tiers & approval workflows' },
    ],
    deltas: [
      { label: 'Listing API latency', before: '15.0 s', after: '< 0.8 s', improvementPct: 95 },
      { label: 'Duplicate event records', before: '100% raw', after: '-60%+ pruned', improvementPct: 62 },
    ],
  },
  {
    id: 'patch',
    tabLabel: 'Patch & EDR',
    moduleName: 'Patch Management & Mitigation Controls',
    period: 'Jul 2025 – Present',
    headlineMetric: '15–30 min saved',
    headlineContext: 'Per vulnerability finding across 3 Fortune 500 enterprises',
    summary:
      'Correlates scanner findings against Microsoft Intune patch compliance and CrowdStrike Falcon mitigation controls across Windows, macOS, and Linux.',
    stack: ['Java', 'Spring Boot', 'Elasticsearch', 'Microsoft Intune', 'CrowdStrike'],
    flowStages: [
      { stage: 'Multi-Scanner Input', detail: 'Qualys · Tenable · CrowdStrike Spotlight' },
      { stage: 'Compliance Correlator', detail: '12-month Win 10/11/Server KB sync + EDR check' },
      { stage: 'Cumulative Patch Resolver', detail: 'Single highest update fixes multi-CVE hosts' },
    ],
    deltas: [
      { label: 'Analyst lookup time', before: '15–30 min', after: 'Instant check', improvementPct: 96 },
      { label: 'Cross-OS EDR coverage', before: 'Windows only', after: 'Win · macOS · Linux', improvementPct: 100 },
    ],
  },
  {
    id: 'anya',
    tabLabel: 'Anya Streaming',
    moduleName: 'Anya — Conversational AI Assistant',
    period: 'Jul 2024 – Jun 2025',
    headlineMetric: '30s → < 3s',
    headlineContext: 'Time-to-first-answer via SSE streaming across 5 product surfaces',
    summary:
      'Sole frontend owner and backend contributor for natural-language security posture querying with live-rendered charts and tables.',
    stack: ['React', 'TypeScript', 'SSE / Streaming', 'Java', 'Spring Boot'],
    flowStages: [
      { stage: 'Multi-Turn Prompt', detail: 'Natural language posture query + saved history' },
      { stage: 'SSE Orchestration', detail: 'Incremental token & structured payload stream' },
      { stage: '5 Product Surfaces', detail: 'Interactive AI-generated charts & tables' },
    ],
    deltas: [
      { label: 'Time to first answer', before: '30.0 s', after: '< 3.0 s', improvementPct: 90 },
      { label: 'Backend API throughput', before: 'Baseline', after: '+80% faster', improvementPct: 80 },
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'armorcode-swe',
    kind: 'experience',
    organization: 'ArmorCode Inc.',
    role: 'Software Engineer (Full Stack)',
    period: 'Jul 2025 – Present',
    location: 'Remote / Hybrid',
    durationTag: 'Current Role',
    disciplines: ['backend', 'fullstack', 'frontend'],
    overview:
      'Architecting enterprise vulnerability mitigation, patch intelligence, and shadow-AI governance across Java/Spring Boot backends and React/TypeScript interfaces.',
    initiatives: [
      {
        id: 'patch-management',
        name: 'Patch Management & Mitigation Controls',
        discipline: 'backend',
        stack: ['Java', 'Spring Boot', 'Elasticsearch'],
        summaryMetric: 'Requested by 3 Fortune 500 customers · Saves 15–30 min per finding',
        impactPoints: [
          {
            title: 'Automated Patch & Control Verification',
            metric: '15–30 min saved / finding',
            description:
              'Backend engineer on a new module requested by 3 Fortune 500 customers that immediately surfaces whether a vulnerability is already patched or blocked by security controls.',
          },
          {
            title: 'Microsoft Intune Integration',
            metric: '12-mo Windows KB sync',
            description:
              'Matched Qualys and scanner findings to Intune-managed devices across Windows 10, 11, and Server so every alert shows compliance status and the exact patch to deploy.',
          },
          {
            title: 'CrowdStrike Falcon EDR Assessment',
            metric: 'Win · macOS · Linux',
            description:
              'Built scanner-agnostic mitigation assessment (Qualys, Tenable, Spotlight) across 3 OS platforms so analysts can deprioritize findings already blocked by EDR.',
          },
          {
            title: 'Cumulative Update Resolver',
            metric: 'Single deployment fix',
            description:
              'Resolved multi-vulnerability patch recommendations by selecting the highest required cumulative update so one deployment remediates every CVE on a host.',
          },
        ],
        architectureNote: {
          challenge:
            'Security teams had to manually cross-reference scanner CVEs against MDM patch catalogs and EDR controls for every alert.',
          solution:
            'Synchronized 12 months of Microsoft security updates with Intune device records and built cross-scanner Falcon mitigation matching in Elasticsearch.',
          impact:
            'Eliminated 15–30 minutes of manual verification per finding and consolidated multi-CVE hosts into a single cumulative patch deployment.',
        },
      },
      {
        id: 'aiem',
        name: 'AIEM (AI Exposure Management)',
        discipline: 'fullstack',
        stack: ['Java', 'Spring Boot', 'MongoDB', 'Kafka', 'React', 'TypeScript'],
        summaryMetric: '20M+ events/day · Listing API 15s → <800ms · Up to 95% faster APIs',
        impactPoints: [
          {
            title: 'Shadow-AI Governance Module',
            metric: '5-member core team',
            description:
              'Core full-stack contributor building the AI app catalog, per-tenant inventory mapped to EU AI Act risk tiers, and enterprise approval workflows.',
          },
          {
            title: 'High-Volume Kafka Ingestion',
            metric: '20M+ events / day',
            description:
              'Ingested telemetry from Zscaler, CrowdStrike, and SentinelOne to detect unsanctioned AI apps—cutting duplicate records by 60%+ and listing latency from 15s to <800ms.',
          },
          {
            title: 'AIEM Governance Frontend',
            metric: 'End-to-end UI ownership',
            description:
              'Built integration onboarding, inventory and approval listings, and a per-tenant AI risk dashboard in React and TypeScript.',
          },
          {
            title: 'Production Latency Profiling',
            metric: 'Up to 95% faster APIs',
            description:
              'Used New Relic traces to eliminate database and query bottlenecks while partnering with product and security teams on feature scope and API contracts.',
          },
        ],
        architectureNote: {
          challenge:
            'Ingesting 20M+ daily telemetry events created severe duplicate inflation and 15-second listing queries on per-tenant inventories.',
          solution:
            'Redesigned Kafka ingestion deduplication, optimized MongoDB indexing/queries using New Relic traces, and shipped a unified onboarding and risk governance UI.',
          impact:
            'Reduced duplicate records by 60%+, dropped listing API latency under 800ms, and sped up critical endpoints by up to 95%.',
        },
      },
    ],
  },
  {
    id: 'armorcode-ase',
    kind: 'experience',
    organization: 'ArmorCode Inc.',
    role: 'Associate Software Engineer',
    period: 'Jul 2024 – Jun 2025',
    location: 'Remote / Hybrid',
    durationTag: '1 Year',
    disciplines: ['frontend', 'fullstack', 'backend'],
    overview:
      'Sole frontend owner for ArmorCode’s conversational AI assistant while extending Spring Boot streaming APIs and leading TypeScript modernization.',
    initiatives: [
      {
        id: 'anya-ai',
        name: 'Anya — Conversational AI Assistant',
        discipline: 'frontend',
        stack: ['React', 'TypeScript', 'SSE', 'Java', 'Spring Boot'],
        summaryMetric: '80% enterprise customer adoption · Time-to-first-answer 30s → <3s',
        impactPoints: [
          {
            title: 'Sole Frontend Ownership',
            metric: '80% enterprise adoption',
            description:
              'Owned the entire frontend experience for Anya, enabling security teams to interrogate their organization’s security posture in natural language.',
          },
          {
            title: 'Real-Time SSE Multi-Turn Chat',
            metric: '30s → <3s first answer',
            description:
              'Engineered streaming chat with persistent conversation history and live rendering of AI-generated charts and tables across 5 product surfaces.',
          },
          {
            title: 'Backend Streaming & Orchestration',
            metric: '+80% API performance',
            description:
              'Extended Java/Spring Boot streaming, history, and LLM orchestration endpoints while boosting backend API performance by up to 80%.',
          },
          {
            title: 'TypeScript Migration & Engineering Velocity',
            metric: '220+ JS → TS · -30% load',
            description:
              'Cut frontend load times by 30%, migrated 220+ JavaScript files to strict TypeScript, and led AI-assisted development adoption across 10+ engineers.',
          },
        ],
        architectureNote: {
          challenge:
            'Blocking LLM query responses took up to 30 seconds before users saw any output, creating drop-offs across security workflows.',
          solution:
            'Implemented incremental Server-Sent Events (SSE) multi-turn streaming with structured chart/table renderers across 5 product surfaces.',
          impact:
            'Achieved sub-3s time-to-first-answer, 80% enterprise customer adoption, and 30% faster frontend load times.',
        },
      },
    ],
  },
  {
    id: 'armorcode-intern',
    kind: 'experience',
    organization: 'ArmorCode Inc.',
    role: 'Software Engineering Intern',
    period: 'Jan 2024 – Jun 2024',
    location: 'Remote / Hybrid',
    durationTag: '6 Months · PPO',
    disciplines: ['frontend'],
    overview:
      'Delivered enterprise dashboard widgets, Admin Panel controls, and a zero-regression UI rollout—converting to a full-time offer within 6 months.',
    stack: ['React', 'TypeScript', 'TailwindCSS', 'Ant Design'],
    impactPoints: [
      {
        title: 'Enterprise Widgets & Admin Controls',
        metric: '100+ enterprise clients',
        description:
          'Built 10+ reusable dashboard widgets alongside Admin Panel feature flags and granular permissions; migrated 100+ legacy JS files to TypeScript.',
      },
      {
        title: 'Zero-Regression UI Rollout',
        metric: '12 modules · Full-time PPO',
        description:
          'Coordinated the redesigned UI launch across 12 production modules without regressions, earning a full-time engineering conversion in 6 months.',
      },
    ],
  },
  {
    id: 'dtu-education',
    kind: 'education',
    organization: 'Delhi Technological University (DCE)',
    role: 'B.Tech in Software Engineering',
    period: '2020 – 2024',
    location: 'Delhi, India',
    durationTag: 'GPA 9.00 / 10',
    disciplines: ['backend', 'fullstack', 'frontend'],
    overview:
      'Strong core foundations in Data Structures & Algorithms, Database Management Systems, Operating Systems, and Object-Oriented Engineering.',
    stack: ['DSA', 'DBMS', 'Operating Systems', 'OOP', 'Java', 'C/C++'],
    impactPoints: [
      {
        title: 'Academic Distinction',
        metric: '9.00 / 10 GPA',
        description:
          'Graduated in Software Engineering from Delhi Technological University (formerly Delhi College of Engineering).',
      },
      {
        title: 'Industry Transition',
        metric: 'Final Semester → Full Time',
        description:
          'Joined ArmorCode Inc. during final semester and converted to Associate Software Engineer immediately upon graduation.',
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-patch',
    index: '01',
    title: 'Patch Compliance & EDR Mitigation Engine',
    organization: 'ArmorCode Inc.',
    period: 'Jul 2025 – Present',
    roleScope: 'Backend Engineering · Fortune 500 Module',
    primaryMetric: '15–30 min',
    primaryMetricLabel: 'Manual triage saved per finding',
    stack: ['Java', 'Spring Boot', 'Elasticsearch', 'Microsoft Intune', 'CrowdStrike Falcon'],
    excerpt:
      'Automated vulnerability patch compliance and cross-OS EDR mitigation checks so security engineers know immediately what is already blocked and which single cumulative update resolves an endpoint.',
    problem:
      'Enterprise security analysts at Fortune 500 organizations were spending 15 to 30 minutes per vulnerability manually checking MDM consoles and EDR policies to determine if a finding was already patched or mitigated.',
    engineeringApproach: [
      {
        heading: 'Microsoft Intune & 12-Month KB Sync',
        detail:
          'Connected Qualys and multi-scanner vulnerability findings to Intune-managed devices while keeping 12 months of Windows 10, 11, and Server security updates synchronized.',
      },
      {
        heading: 'Cross-OS CrowdStrike Falcon Assessment',
        detail:
          'Built scanner-agnostic EDR mitigation checks across Windows, macOS, and Linux for findings originating from Qualys, Tenable, or CrowdStrike Spotlight.',
      },
      {
        heading: 'Cumulative Update Resolution',
        detail:
          'Calculated the highest required cumulative update for multi-CVE endpoints so a single deployment remediates all outstanding vulnerabilities.',
      },
    ],
    outcomes: [
      { figure: '3 Fortune 500', description: 'Enterprise customers sponsoring and adopting the module' },
      { figure: '15–30 min', description: 'Saved per finding by eliminating manual compliance lookup' },
      { figure: '3 OS Platforms', description: 'Unified Falcon EDR assessment across Windows, macOS & Linux' },
    ],
  },
  {
    id: 'cs-aiem',
    index: '02',
    title: 'AI Exposure Management (AIEM) Platform',
    organization: 'ArmorCode Inc.',
    period: 'Jul 2025 – Present',
    roleScope: 'Full Stack Core Contributor · 5-Member Team',
    primaryMetric: '20M+ / day',
    primaryMetricLabel: 'Telemetry events ingested',
    stack: ['Java', 'Spring Boot', 'Kafka', 'MongoDB', 'React', 'TypeScript', 'New Relic'],
    excerpt:
      'End-to-end shadow-AI discovery, EU AI Act risk classification, and tenant governance built on a 20M+ event/day Kafka pipeline with sub-second inventory queries.',
    problem:
      'Enterprises lacked visibility into unsanctioned AI tools across employees, while raw telemetry streams from Zscaler, CrowdStrike, and SentinelOne caused massive record duplication and 15-second query bottlenecks.',
    engineeringApproach: [
      {
        heading: 'High-Throughput Kafka Deduplication',
        detail:
          'Built ingestion pipelines handling 20M+ daily security events while eliminating over 60% of duplicate records before persistence.',
      },
      {
        heading: 'Sub-Second Query & New Relic Tuning',
        detail:
          'Profiled production bottlenecks in New Relic and optimized MongoDB queries, cutting listing API latency from 15s to <800ms and accelerating key endpoints up to 95%.',
      },
      {
        heading: 'Full-Stack Governance Experience',
        detail:
          'Delivered integration onboarding, EU AI Act risk-tier inventory, approval workflows, and per-tenant AI risk dashboards in React/TypeScript.',
      },
    ],
    outcomes: [
      { figure: '15s → <800ms', description: 'Listing API response time reduction in production' },
      { figure: '60%+ fewer', description: 'Duplicate records across 20M+ ingested events/day' },
      { figure: 'Up to 95%', description: 'Latency improvement across critical governance APIs' },
    ],
  },
  {
    id: 'cs-anya',
    index: '03',
    title: 'Anya — Streaming Conversational Security AI',
    organization: 'ArmorCode Inc.',
    period: 'Jul 2024 – Jun 2025',
    roleScope: 'Sole Frontend Owner · Backend Contributor',
    primaryMetric: '80%',
    primaryMetricLabel: 'Enterprise customer adoption',
    stack: ['React', 'TypeScript', 'SSE / Streaming', 'Java', 'Spring Boot'],
    excerpt:
      'Low-latency multi-turn security assistant embedded across 5 product surfaces, streaming natural-language answers alongside interactive charts and tables in under 3 seconds.',
    problem:
      'Security leaders needed immediate answers from complex posture datasets without writing intricate filters, yet early synchronous responses took 30 seconds to render.',
    engineeringApproach: [
      {
        heading: 'SSE Multi-Turn Streaming Client',
        detail:
          'Architected the React/TypeScript streaming experience with saved history and live rendering of AI-generated charts and tables across 5 product surfaces.',
      },
      {
        heading: 'Orchestration & Backend Speedups',
        detail:
          'Extended Spring Boot streaming, persistence, and LLM orchestration APIs, lifting backend performance by up to 80%.',
      },
      {
        heading: 'Codebase Modernization & Velocity',
        detail:
          'Reduced frontend load time by 30%, migrated 220+ JS files to strict TypeScript, and spearheaded AI-assisted development workflows across 10+ engineers.',
      },
    ],
    outcomes: [
      { figure: '30s → <3s', description: 'Time-to-first-answer achieved through SSE streaming' },
      { figure: '80% adoption', description: 'Actively used across ArmorCode enterprise accounts' },
      { figure: '220+ files', description: 'Migrated from legacy JavaScript to strict TypeScript' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'TypeScript', 'JavaScript', 'C/C++', 'SQL', 'HTML', 'CSS'],
    focusNote: 'Daily production work in Java & strict TypeScript',
  },
  {
    category: 'Frontend Architecture',
    items: ['React.js', 'TailwindCSS', 'Ant Design', 'SSE / Streaming', 'Responsive Design'],
    focusNote: 'Low-latency streaming interfaces & reusable design systems',
  },
  {
    category: 'Backend & Distributed Systems',
    items: ['Spring Boot', 'REST APIs', 'Apache Kafka', 'Redis', 'Query Optimization'],
    focusNote: '20M+ events/day ingestion & sub-second API tuning',
  },
  {
    category: 'Databases & Search',
    items: ['MongoDB', 'Elasticsearch', 'MySQL', 'Firebase Firestore'],
    focusNote: 'High-volume indexing, deduplication & compliance correlation',
  },
  {
    category: 'Observability & Tooling',
    items: ['New Relic', 'Grafana', 'Docker', 'Jenkins', 'Git', 'GitHub', 'Postman'],
    focusNote: 'Production latency profiling & CI/CD reliability',
  },
  {
    category: 'Computer Science Foundations',
    items: ['Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Object-Oriented Programming'],
    focusNote: 'B.Tech Software Engineering · DTU (9.00 GPA)',
  },
];
