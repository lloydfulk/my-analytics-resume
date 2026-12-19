export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface FeaturedInitiative {
  eyebrow: string;
  title: string;
  metric: string;
  desc: string;
  tech: string[];
}

export interface ExperienceItem {
  role: string;
  subtitle?: string;
  sector?: 'Federal' | 'State';
  grade?: string;
  company: string;
  period: string;
  location: string;
  impact: string;
  details: string[];
}

export interface EducationItem {
  school: string;
  period: string;
  location: string;
  degrees: string[];
  note?: string;
}

export interface CredentialItem {
  name: string;
  detail: string;
}

export interface AwardItem {
  title: string;
  detail: string;
}

export const profile = {
  name: 'Michael Lloyd Fulk, PE',
  shortName: 'Lloyd Fulk, PE',
  roleLine: 'Analytics, Capital Portfolio Strategy, and Program Controls',
  badge: 'Washington, DC | Licensed PE | Benchmarking Consultant',
  summary:
    'Licensed Professional Engineer (PE), Benchmarking Consultant, and former GS-14 Federal Program Administrator with 11+ years of experience directing multi-billion-dollar facility capital portfolios, enterprise programs, and analytics across PTAG, the Department of the Army, and the Smithsonian Institution. Currently pursuing an M.S. in Analytics at Georgia Tech.',
  location: 'Washington, DC',
  email: 'mlloydf@outlook.com',
  linkedin: 'https://www.linkedin.com/in/mlfulk',
  github: 'https://github.com/lloydfulk',
  updated: '19 Dec 2026',
} as const;

export const highlights: HighlightMetric[] = [
  {
    value: '~$22B/yr',
    label: 'Capital Portfolio Managed',
    detail: 'Worldwide Army installations across 65 programs',
  },
  {
    value: '-85%',
    label: 'Budget Error Reduction',
    detail: 'Enterprise data governance and executive BI',
  },
  {
    value: '11+ Years',
    label: 'Engineering and Analytics',
    detail: 'Licensed PE | Former GS-14 | M.S. Analytics Candidate',
  },
];

export const primaryPlatforms = [
  'Autodesk Construction Cloud',
  'Autodesk Forma',
  'NetSuite',
] as const;

export const enterprisePlatforms = [
  'Autodesk Construction Cloud',
  'Autodesk Forma',
  'NetSuite',
  'OneStream',
  'IBM TRIRIGA',
  'BUILDER SMS',
  'AutoCAD',
  'Revit',
  'Microsoft 365',
  'PowerApps',
  'SharePoint',
  'RStudio/Connect',
  'Positron',
  'Photoshop/GIMP',
] as const;

export const analyticsStack = {
  etl: [
    'Python',
    'SQL',
    'Tableau Prep',
    'Excel VBA',
    'Jupyter Notebooks',
    'MariaDB/QuestDB',
  ],
  analysis: [
    'Tableau Desktop',
    'Tableau Server',
    'Palantir Foundry',
    'Excel',
    'ArcGIS',
    'Visio',
    'Grafana',
  ],
} as const;

export const technicalStack = {
  frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js'],
  backend: [
    'Node.js',
    'PostgreSQL',
    'Cloudflare Workers',
    'Docker',
    'Vercel',
    'Git',
    'Claude Code',
    'Antigravity',
  ],
} as const;

export const aptitudes = [
  'Multi-Year Capital Planning',
  'Business Intelligence',
  'Investment Prioritization',
  'Resource Programming',
  'Program Controls and Risk',
  'Capital Portfolio Management',
  'Federal Budgeting',
  'Project Management',
  'Cross-Functional Leadership',
  'Change Management',
  'Benchmarking',
  'Financial Forecasting',
  'Data Governance',
  'Executive Decision Support',
  'Lessons Learned',
  'Partnering',
] as const;

export const featuredInitiatives: FeaturedInitiative[] = [
  {
    eyebrow: 'Federal Governance',
    title: 'Enterprise Installations Data Governance',
    metric: '-85% Budget Errors',
    desc: 'Deployed enterprise data governance, change control, and executive dashboards to validate multi-year forecasts across 65 Army-wide operational, support, and construction programs (~$22B/yr portfolio).',
    tech: ['OneStream', 'Palantir Foundry', 'Tableau', 'Microsoft 365'],
  },
  {
    eyebrow: 'Portfolio Benchmarking',
    title: 'Capital Portfolio Benchmarking and Delivery Analytics',
    metric: 'Multi-Client Portfolios',
    desc: 'Leading capital project benchmarking and performance assessments across concurrent construction portfolios -- integrating enterprise project-delivery platforms with open-source data and proprietary frameworks to advise executive sponsors on cost and schedule.',
    tech: [
      'Autodesk Construction Cloud',
      'Python',
      'Benchmarking',
      'Program Controls',
    ],
  },
  {
    eyebrow: 'Portfolio Analytics',
    title: 'Smithsonian Portfolio Dashboards and 1-to-N Prioritization',
    metric: 'Hundreds of Hours/Yr',
    desc: 'Represented Smithsonian Facilities on the CII Federal Facilities Benchmarking working group; built 1-to-N capital prioritization tools and automated portfolio dashboards analyzing condition assessments, backlogs, and lifecycle/cost benchmarks.',
    tech: ['Tableau', 'Python', 'Excel', 'CII Benchmarking'],
  },
  {
    eyebrow: 'Project Controls',
    title: 'FReD / IBM TRIRIGA Project Controls Modernization',
    metric: 'Enterprise Rollout',
    desc: "Led multi-year enhancements to Smithsonian OPDC's IBM TRIRIGA capital project management system (FReD), bridging business users and developers to establish data governance, cost/schedule tracking workflows, technical documentation, and PM onboarding.",
    tech: [
      'IBM TRIRIGA',
      'Data Governance',
      'Cost/Schedule Controls',
      'Documentation',
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Benchmarking Consultant',
    company: 'PTAG Incorporated',
    period: 'May 2026 - Present',
    location: 'Remote, Washington, DC',
    impact:
      'Leading capital project benchmarking, program analytics, and performance assessment across concurrent client construction portfolios.',
    details: [
      'Guide multidisciplinary teams evaluating key performance measures such as cost and schedule across concurrent client construction portfolios.',
      'Integrate enterprise project-delivery platforms (including Autodesk Construction Cloud) with open-source data and proprietary frameworks to establish capital portfolio metrics and advise executive sponsors.',
    ],
  },
  {
    role: 'Installations Program Administrator',
    subtitle: 'Operations Research Analyst (1515)',
    sector: 'Federal',
    grade: 'GS-12 to GS-14',
    company: 'U.S. Department of the Army, Deputy Chief of Staff G-4',
    period: 'Jun 2021 - May 2026',
    location: 'Washington, DC',
    impact:
      'Directed multi-year capital programming across the ~$22B/yr worldwide Army installations portfolio and cut installations budget errors by 85%.',
    details: [
      'Directed requirements collection, project prioritization, five-year capital programming, and annual obligation forecasting across worldwide construction, maintenance, restoration, and mission-critical facility operations.',
      'Established portfolio-wide controls (integrated schedules, risk registers, enterprise change control, and executive dashboards) to validate multi-year forecasts across four concurrent program, budget, and execution cycles.',
      'Authored decision memoranda, budget justifications, and oversight packages for Department leadership, Army Budget Office, OSD, OMB, and Congress to help secure billions in critical facility and construction funding.',
      'Directed cross-functional representatives across 65 Army-wide programs and deployed enterprise data governance (OneStream, Palantir Foundry, Tableau, and Microsoft 365) cutting budget errors by 85%.',
    ],
  },
  {
    role: 'Pre-Design Engineer',
    subtitle: 'Civil Engineer (0810)',
    sector: 'Federal',
    grade: 'GS-07 to GS-11',
    company: 'Smithsonian Institution, OPDC: FICE',
    period: 'Feb 2017 - Jun 2021',
    location: 'Washington, DC',
    impact:
      'Led capital pre-design planning, IBM TRIRIGA (FReD) controls modernization, and automated portfolio analytics across major Smithsonian museums and research centers.',
    details: [
      'Created pre-design planning and design documents for capital facilities, museum/exhibit upgrades, and deferred maintenance coordinating federal appropriations and Trust funding (NZCBI, NASM, NPM, SAAM/NPG, ACM, SERC, and SAO).',
      "Led multi-year enhancements to OPDC's IBM TRIRIGA capital project management system (FReD), establishing data governance, cost/schedule tracking workflows, technical documentation, and PM onboarding.",
      'Represented Smithsonian Facilities on the CII Federal Facilities Benchmarking working group; built 1-to-N prioritization tools and automated Tableau, Excel, and Python dashboards saving Program Managers hundreds of hours annually.',
      'Partnered with and onboarded Program Managers, stepping in during transitions (notably NZCBI) to lead facilities capital planning across operations, scientific, and animal-care teams.',
    ],
  },
  {
    role: 'Transportation Engineer',
    sector: 'State',
    company: 'Maryland State Highway Administration, Office of Highway Development',
    period: 'Jun 2015 - Feb 2017',
    location: 'Baltimore, MD',
    impact:
      'Delivered a $9M+ civil infrastructure portfolio end-to-end from planning through construction, commissioning, and closeout.',
    details: [
      'Led multidisciplinary in-house and A/E consultant teams on a $9M+ civil infrastructure portfolio, aligning municipal, property owner, and agency priorities.',
      'Developed acquisition strategies, procurement schedules, SOWs, RFPs, independent cost estimates, and technical evaluations; managed change control and contractor performance through turnover, warranty, and closeout.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    school: 'Georgia Institute of Technology',
    period: 'Aug 2025 - Present',
    location: 'Virtual',
    degrees: ['Pursuing Master of Science in Analytics'],
  },
  {
    school: 'Syracuse University',
    period: 'Aug 2011 - May 2015',
    location: 'Syracuse, NY',
    degrees: ['B.S. in Civil Engineering', 'B.A. in History of Architecture'],
    note: '147 semester hours',
  },
];

export const licenses: CredentialItem[] = [
  {
    name: 'Professional Engineer (P.E.)',
    detail: 'State of Maryland (Active)',
  },
  {
    name: 'NetSuite Certified BI and Reporting Associate',
    detail: 'Oracle NetSuite',
  },
  {
    name: 'Tableau Desktop Specialist Certification',
    detail: 'Tableau',
  },
  {
    name: "Contracting Officer's Technical Representative (COTR)",
    detail: 'Federal Acquisition Certification Training (2018)',
  },
];

export const awards: AwardItem[] = [
  {
    title: 'Civilian Service Achievement Medal',
    detail: '19 Dec 2025',
  },
  {
    title: 'Federal Performance Awards',
    detail: '15 awards over nine years (2017 to 2026)',
  },
];
