import type { FAQItem } from '@/lib/types'

export interface TemplateRegistryItem {
  slug: string
  href: string
  title: string
  description: string
  metaDescription: string
  category: 'Documentation' | 'Docker' | 'Starters'
  topics: string[]
  keywords: string[]
  faqs: FAQItem[]
  relatedSlugs: string[]
}

export const TEMPLATES_REGISTRY: TemplateRegistryItem[] = [
  {
    slug: 'readme-template',
    href: '/templates/readme-template',
    title: 'Standard README Blueprint',
    description:
      'Copy-ready Markdown README template with badges, installation steps, architecture overview, and MIT license.',
    metaDescription:
      'Free production-ready GitHub README.md template with badges, feature lists, quick-start instructions, and license sections.',
    category: 'Documentation',
    topics: ['git', 'nextjs'],
    keywords: ['readme template', 'markdown readme boilerplate', 'github project readme'],
    faqs: [
      {
        question: 'What sections should every open-source README include?',
        answer:
          'A clear one-line pitch, live demo or screenshot, prerequisites, copy-paste local setup commands, environment variables, and license.',
      },
    ],
    relatedSlugs: ['/ai/readme-generator', '/templates/github-profile', '/tools/markdown-preview'],
  },
  {
    slug: 'docker-compose',
    href: '/templates/docker-compose',
    title: 'Docker Compose Node + Postgres + Redis Stack',
    description:
      'Local container stack configuring Node.js API, PostgreSQL database, persistent volumes, and Redis cache.',
    metaDescription:
      'Production-ready docker-compose.yml boilerplate for Node.js, PostgreSQL, and Redis with healthchecks and named volumes.',
    category: 'Docker',
    topics: ['docker', 'nodejs'],
    keywords: ['docker compose template', 'node postgres redis docker', 'docker boilerplate'],
    faqs: [
      {
        question: 'Why use named Docker volumes for PostgreSQL?',
        answer:
          'Named volumes persist database files across container restarts and image upgrades.',
      },
    ],
    relatedSlugs: ['/tools/yaml-formatter', '/topic/docker', '/learn/systems/scaling'],
  },
  {
    slug: 'react-starter',
    href: '/templates/react-starter',
    title: 'React TypeScript Component Starter',
    description:
      'Clean TypeScript React functional component template with typed props, abortable fetch, loading, and error states.',
    metaDescription:
      'Copy-ready React TypeScript functional component boilerplate featuring AbortController async state handling, strict props, and error boundaries.',
    category: 'Starters',
    topics: ['react', 'typescript'],
    keywords: ['react typescript component template', 'react starter boilerplate'],
    faqs: [
      {
        question: 'Why include AbortController inside data-fetching hooks?',
        answer:
          'Canceling stale requests on unmount or dependency changes prevents race conditions and memory warnings.',
      },
    ],
    relatedSlugs: ['/learn/react/state-management', '/learn/typescript/tsconfig-guide', '/ai/unit-test'],
  },
  {
    slug: 'vscode-settings',
    href: '/templates/vscode-settings',
    title: 'VS Code settings.json Configuration',
    description:
      'Opinionated VS Code settings for format-on-save, ESLint auto-fix, Prettier formatting, and search exclusions.',
    metaDescription:
      'Recommended VS Code settings.json for TypeScript, Next.js, Prettier, and ESLint with format-on-save, auto-fix rules, and clean search exclusions.',
    category: 'Starters',
    topics: ['typescript', 'git'],
    keywords: ['vscode settings json', 'prettier eslint vscode config'],
    faqs: [
      {
        question: 'Where do project-level VS Code settings live?',
        answer: 'Place them inside .vscode/settings.json at your repository root.',
      },
    ],
    relatedSlugs: ['/learn/typescript/tsconfig-guide', '/topic/typescript', '/templates/react-starter'],
  },
  {
    slug: 'github-profile',
    href: '/templates/github-profile',
    title: 'GitHub Profile README Builder',
    description:
      'Interactive Markdown builder for your GitHub profile README featuring your real bio, custom stack badges, and links.',
    metaDescription:
      'Build a standout GitHub Profile README.md interactively with custom bio, dynamic tech stack shields.io badges, live preview, and social links.',
    category: 'Documentation',
    topics: ['git'],
    keywords: ['github profile readme generator', 'github bio markdown builder'],
    faqs: [
      {
        question: 'How do I activate a GitHub profile README?',
        answer:
          'Create a public repository matching your exact GitHub username and commit a README.md at the root.',
      },
    ],
    relatedSlugs: ['/templates/readme-template', '/tools/markdown-preview', '/career/resume-review'],
  },
  {
    slug: 'portfolio',
    href: '/templates/portfolio',
    title: 'Developer Portfolio Config Schema',
    description:
      'Generate structured JSON portfolio manifests for projects, skills, and social links.',
    metaDescription:
      'Generate structured JSON portfolio configuration manifests for developer portfolio websites, theme tokens, sections, and static site generators.',
    category: 'Starters',
    topics: ['react', 'nextjs'],
    keywords: ['developer portfolio config', 'portfolio json template'],
    faqs: [
      {
        question: 'Why store portfolio data in JSON?',
        answer:
          'Separating project data from presentation lets you render case-study pages, filters, and sitemaps programmatically.',
      },
    ],
    relatedSlugs: ['/projects', '/tools/json-formatter', '/templates/github-profile'],
  },
  {
    slug: 'api-docs',
    href: '/templates/api-docs',
    title: 'REST API Endpoint Markdown Schema',
    description:
      'Draft clean REST API documentation containing path params, headers, JSON payloads, and error codes.',
    metaDescription:
      'Interactive REST API Markdown documentation builder generating endpoint specifications, curl examples, headers, and JSON response schemas cleanly.',
    category: 'Documentation',
    topics: ['nodejs', 'typescript'],
    keywords: ['rest api documentation template', 'api markdown schema'],
    faqs: [
      {
        question: 'Can I generate API docs automatically from code?',
        answer: 'Yes—try our AI API Documentation Builder at /ai/api-docs.',
      },
    ],
    relatedSlugs: ['/ai/api-docs', '/tools/json-formatter', '/tools/markdown-preview'],
  },
]

export interface ProxiedHubItem {
  slug: string
  href: string
  title: string
  description: string
  category: 'Productivity' | 'Converters' | 'Finance' | 'AI & Career'
  badge: string
  keywords: string[]
  subLinks: Array<{ title: string; href: string }>
}

export const PROXIED_HUBS: ProxiedHubItem[] = [
  {
    slug: 'pdftoolkit',
    href: '/pdftoolkit',
    title: 'PDF Toolkit Suite',
    description:
      'Merge, split, compress, convert, and manipulate PDF documents fast right from your browser.',
    category: 'Productivity',
    badge: 'PDF Suite',
    keywords: ['pdf toolkit', 'merge pdf', 'compress pdf', 'split pdf'],
    subLinks: [
      { title: 'All PDF Tools', href: '/pdftoolkit/tools' },
      { title: 'Merge PDF', href: '/pdftoolkit/tools/merge-pdf' },
      { title: 'Split PDF', href: '/pdftoolkit/tools/split-pdf' },
      { title: 'Compress PDF', href: '/pdftoolkit/tools/compress-pdf' },
      { title: 'PDF to JPG', href: '/pdftoolkit/tools/pdf-to-jpg' },
      { title: 'JPG to PDF', href: '/pdftoolkit/tools/jpg-to-pdf' },
      { title: 'PDF to Word', href: '/pdftoolkit/tools/pdf-to-word' },
      { title: 'Word to PDF', href: '/pdftoolkit/tools/word-to-pdf' },
      { title: 'Rotate PDF', href: '/pdftoolkit/tools/rotate-pdf' },
      { title: 'Extract PDF Pages', href: '/pdftoolkit/tools/extract-pages' },
      { title: 'Remove PDF Pages', href: '/pdftoolkit/tools/remove-pages' },
    ],
  },
  {
    slug: 'converter-hub',
    href: '/converter-hub',
    title: 'Converter Hub',
    description:
      'Multi-purpose unit, data, currency, and format conversion suite for everyday engineering and math tasks.',
    category: 'Converters',
    badge: 'Converters',
    keywords: ['unit converter', 'converter hub', 'file converter'],
    subLinks: [
      { title: 'All Converters', href: '/converter-hub/converters' },
      { title: 'Length Converters', href: '/converter-hub/converters/length' },
      { title: 'Temperature Converters', href: '/converter-hub/converters/temperature' },
      { title: 'Weight Converters', href: '/converter-hub/converters/weight' },
      { title: 'Digital Storage', href: '/converter-hub/converters/digital-storage' },
      { title: 'Currency Converter', href: '/converter-hub/converters/currency' },
      { title: 'MB to GB', href: '/converter-hub/converters/mb-to-gb' },
      { title: 'Inches to CM', href: '/converter-hub/converters/inches-to-cm' },
      { title: 'Fahrenheit to Celsius', href: '/converter-hub/converters/fahrenheit-to-celsius' },
      { title: 'Pounds to KG', href: '/converter-hub/converters/pounds-to-kg' },
    ],
  },
  {
    slug: 'finance-calculator-hub',
    href: '/finance-calculator-hub',
    title: 'Finance Calculator Hub',
    description:
      'Interactive compound interest, mortgage, retirement, debt payoff, and budgeting calculators to model savings.',
    category: 'Finance',
    badge: 'Calculators',
    keywords: ['finance calculator', 'compound interest', 'mortgage calculator', 'retirement calculator'],
    subLinks: [
      { title: 'All Calculators', href: '/finance-calculator-hub/calculators' },
      { title: 'Compound Interest', href: '/finance-calculator-hub/calculators/compound-interest' },
      { title: 'Mortgage Calculator', href: '/finance-calculator-hub/calculators/mortgage' },
      { title: 'Retirement Planner', href: '/finance-calculator-hub/calculators/retirement' },
      { title: 'Debt Payoff', href: '/finance-calculator-hub/calculators/debt-payoff' },
      { title: 'Simple Interest', href: '/finance-calculator-hub/calculators/simple-interest' },
      { title: 'Auto Loan', href: '/finance-calculator-hub/calculators/auto-loan' },
      { title: 'Budget Planner', href: '/finance-calculator-hub/calculators/budget' },
      { title: 'Net Worth Tracker', href: '/finance-calculator-hub/calculators/net-worth' },
    ],
  },
  {
    slug: 'interview-coach-ai',
    href: '/interview-coach-ai',
    title: 'AI Interview Coach',
    description:
      'Dedicated conversational AI interview prep coach with tailored behavioral and technical feedback loops.',
    category: 'AI & Career',
    badge: 'Interview AI',
    keywords: ['ai interview coach', 'mock interview coaching', 'behavioral prep'],
    subLinks: [
      { title: 'Mock Interview', href: '/interview-coach-ai/mock-interview' },
      { title: 'Resume Review', href: '/interview-coach-ai/resume-review' },
      { title: 'Behavioral Questions', href: '/interview-coach-ai/behavioral-questions' },
      { title: 'STAR Method', href: '/interview-coach-ai/star-method' },
      { title: 'Software Engineering Q&As', href: '/interview-coach-ai/interview-questions/software-engineering' },
      { title: 'Product Management Q&As', href: '/interview-coach-ai/interview-questions/product-management' },
    ],
  },
  {
    slug: 'ai-writing',
    href: '/ai-writing',
    title: 'AI Writing Studio',
    description:
      'Grammar check, AI humanizer, tone rewriting, and email polishing assistants.',
    category: 'AI & Career',
    badge: 'Writing AI',
    keywords: ['ai writing', 'grammar checker', 'technical writing assistant'],
    subLinks: [
      { title: 'AI Humanizer', href: '/ai-writing/ai-humanizer' },
      { title: 'Grammar Checker', href: '/ai-writing/grammar-checker' },
      { title: 'Tone Changer', href: '/ai-writing/tone-changer' },
      { title: 'Email Rewriter', href: '/ai-writing/email-rewriter' },
    ],
  },
]

export interface CollectionItemData {
  title: string
  description: string
  href: string
  type: 'Tool' | 'Assistant' | 'Template' | 'Hub' | 'Guide'
}

export interface CollectionPack {
  slug: string
  title: string
  description: string
  metaDescription: string
  accent: string
  items: CollectionItemData[]
}

export const COLLECTIONS_REGISTRY: CollectionPack[] = [
  {
    slug: 'frontend-toolkit',
    title: 'Frontend Developer Toolkit',
    description:
      'Essential utilities, color/CSS generators, React starters, and WCAG audits for modern UI engineering.',
    metaDescription:
      'Curated Frontend Developer Toolkit with JSON Formatter, CSS Gradient Generator, Color Picker, Regex Builder, and React Starter.',
    accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
    items: [
      { title: 'JSON Formatter & Validator', description: 'Beautify and validate API payloads locally.', href: '/tools/json-formatter', type: 'Tool' },
      { title: 'Color Picker & WCAG Contrast', description: 'Convert HEX/RGB/HSL and check contrast ratios.', href: '/tools/color-picker', type: 'Tool' },
      { title: 'CSS Gradient Generator', description: 'Design and export cross-browser CSS gradients.', href: '/tools/gradient-generator', type: 'Tool' },
      { title: 'React Component Starter', description: 'Typed React functional component boilerplate.', href: '/templates/react-starter', type: 'Template' },
      { title: 'AI Accessibility Auditor', description: 'Audit JSX/HTML for WCAG 2.2 AA compliance.', href: '/ai/accessibility', type: 'Assistant' },
      { title: 'React State Management Guide', description: 'Deep dive into React rendering and transitions.', href: '/learn/react/state-management', type: 'Guide' },
    ],
  },
  {
    slug: 'backend-toolkit',
    title: 'Backend Systems & Database Pack',
    description:
      'Decode JWTs, format SQL/YAML, test cron schedules, and spin up Node + Postgres Docker stacks.',
    metaDescription:
      'Backend Systems Toolkit featuring JWT Decoder, SQL Formatter, Cron Generator, Docker Compose stack, and SQL AI Generator.',
    accent: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
    items: [
      { title: 'JWT Decoder & Inspector', description: 'Inspect claims and verify HMAC signatures locally.', href: '/tools/jwt-decoder', type: 'Tool' },
      { title: 'SQL Formatter & Beautifier', description: 'Format and align SQL queries cleanly.', href: '/tools/sql-formatter', type: 'Tool' },
      { title: 'Cron Expression Generator', description: 'Explain crontab expressions and preview runs.', href: '/tools/cron-generator', type: 'Tool' },
      { title: 'Docker Compose Node-Postgres Stack', description: 'Local container stack for Node, Postgres, and Redis.', href: '/templates/docker-compose', type: 'Template' },
      { title: 'AI SQL & MongoDB Generator', description: 'Turn requirements into indexed SQL or aggregations.', href: '/ai/sql-generator', type: 'Assistant' },
      { title: 'Solving CORS Policy Errors', description: 'Fix preflight OPTIONS and Access-Control headers.', href: '/debug/web/cors-policy', type: 'Guide' },
    ],
  },
  {
    slug: 'ai-toolkit',
    title: 'AI Engineering Toolkit',
    description:
      'Prompt optimization, code review, unit testing, API doc generation, and AI writing workflows.',
    metaDescription:
      'AI Engineering Toolkit with Prompt Optimizer, Unit Test Generator, Security Auditor, API Doc Builder, and AI Writing Studio.',
    accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    items: [
      { title: 'AI Prompt Optimizer', description: 'Structure raw prompts with constraints and schemas.', href: '/ai/prompt-optimizer', type: 'Assistant' },
      { title: 'AI Code Explainer & Reviewer', description: 'Deconstruct logic and catch edge-case bugs.', href: '/ai/code-explainer', type: 'Assistant' },
      { title: 'AI Unit Test Generator', description: 'Generate Jest, Vitest, or PyTest suites.', href: '/ai/unit-test', type: 'Assistant' },
      { title: 'AI API Documentation Builder', description: 'Create Markdown or OpenAPI 3.1 docs from code.', href: '/ai/api-docs', type: 'Assistant' },
      { title: 'AI Writing Studio', description: 'Grammar checking, rewriting, and summaries.', href: '/ai-writing', type: 'Hub' },
    ],
  },
  {
    slug: 'seo-growth-pack',
    title: 'Technical SEO & Launch Pack',
    description:
      'Everything needed to ship indexable web pages: Meta Tags, JSON-LD Schema, XML Sitemaps, robots.txt, and SVG/Image compression.',
    metaDescription:
      'Technical SEO Toolkit for developers: Meta Tag Generator, Schema JSON-LD Generator, XML Sitemap Generator, robots.txt, and Image Compressor.',
    accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
    items: [
      { title: 'Meta Tag & Open Graph Generator', description: 'Generate SERP and social preview tags.', href: '/tools/meta-tag-generator', type: 'Tool' },
      { title: 'SEO Schema JSON-LD Generator', description: 'Emit TechArticle & SoftwareApplication schema.', href: '/tools/schema-generator', type: 'Tool' },
      { title: 'sitemap.xml Generator', description: 'Build XML-escaped URL sitemaps.', href: '/tools/sitemap-generator', type: 'Tool' },
      { title: 'robots.txt Generator', description: 'Configure crawler directives safely.', href: '/tools/robots-txt-generator', type: 'Tool' },
      { title: 'Client Image Compressor', description: 'Convert heavy PNGs to compressed WebP/JPEG.', href: '/tools/image-compressor', type: 'Tool' },
      { title: 'SVG Code Optimizer', description: 'Strip bloat from vector icons.', href: '/tools/svg-optimizer', type: 'Tool' },
    ],
  },
  {
    slug: 'interview-prep-pack',
    title: 'Software Engineering Interview Pack',
    description:
      'Practice coding quizzes, simulate live system design rounds, optimize your ATS resume, and review salary benchmarks.',
    metaDescription:
      'Complete developer interview preparation pack: Mock Interview Simulator, AI Interview Coach, ATS Resume Reviewer, Quizzes, and Salary Guides.',
    accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20',
    items: [
      { title: 'AI Interview Coach', description: 'Full interactive interview coaching workspace.', href: '/interview-coach-ai', type: 'Hub' },
      { title: 'AI Interview Simulator', description: 'Frontend & System Design technical mock loops.', href: '/ai/interview-simulator', type: 'Assistant' },
      { title: 'ATS Resume Optimizer', description: 'Score resume keywords and quantified bullets.', href: '/career/resume-review', type: 'Tool' },
      { title: 'Technical Mini Quizzes', description: 'Active-recall flashcards & quizzes across stacks.', href: '/learn/quiz', type: 'Guide' },
      { title: 'Interview Q&A Bank', description: 'Searchable Frontend, Backend, and System Design Q&As.', href: '/career/interview-prep', type: 'Guide' },
    ],
  },
  {
    slug: 'productivity-pack',
    title: 'Everyday Developer & PDF Suite',
    description:
      'PDF manipulation, universal unit converters, finance modeling, QR generation, and Markdown editing in one place.',
    metaDescription:
      'Developer and creator productivity pack featuring PDF Toolkit, Converter Hub, Finance Calculator Hub, QR Generator, and Markdown Preview.',
    accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    items: [
      { title: 'PDF Toolkit Suite', description: 'Merge, split, and compress PDFs quickly.', href: '/pdftoolkit', type: 'Hub' },
      { title: 'Converter Hub', description: 'Units, currencies, and data conversions.', href: '/converter-hub', type: 'Hub' },
      { title: 'Finance Calculator Hub', description: 'Compound interest, EMI, SIP, and ROI tools.', href: '/finance-calculator-hub', type: 'Hub' },
      { title: 'Offline QR Code Generator', description: 'Export crisp SVG & PNG QR codes locally.', href: '/tools/qr-generator', type: 'Tool' },
      { title: 'Markdown Live Previewer', description: 'Safe real-time Markdown editor and preview.', href: '/tools/markdown-preview', type: 'Tool' },
    ],
  },
]

export interface ResourceItem {
  title: string
  description: string
  url: string
  category: 'UI & Icons' | 'APIs & Auth' | 'Databases' | 'Hosting & Infra' | 'AI & LLMs' | 'Testing & Perf'
  tags: string[]
}

export const RESOURCES_REGISTRY: ResourceItem[] = [
  {
    title: 'Lucide Icons',
    description: 'Clean, tree-shakable vector icon library built for React, Vue, and vanilla SVG.',
    url: 'https://lucide.dev',
    category: 'UI & Icons',
    tags: ['SVG', 'React', 'Open Source'],
  },
  {
    title: 'Tailwind CSS v4',
    description: 'Utility-first CSS framework with zero-runtime Oxide engine and native CSS variables.',
    url: 'https://tailwindcss.com',
    category: 'UI & Icons',
    tags: ['CSS', 'Design System'],
  },
  {
    title: 'Radix Primitives',
    description: 'Unstyled, accessible UI primitives for dialogs, popovers, and tabs.',
    url: 'https://www.radix-ui.com',
    category: 'UI & Icons',
    tags: ['Accessibility', 'React'],
  },
  {
    title: 'Groq Cloud Console',
    description: 'Ultra-low-latency inference API running Llama 3.3 70B with free developer tier keys.',
    url: 'https://console.groq.com',
    category: 'AI & LLMs',
    tags: ['BYOK', 'Llama 3.3', 'Free Tier'],
  },
  {
    title: 'Vercel AI SDK',
    description: 'TypeScript toolkit for streaming AI text and structured object outputs in Next.js.',
    url: 'https://sdk.vercel.ai',
    category: 'AI & LLMs',
    tags: ['Next.js', 'Streaming'],
  },
  {
    title: 'JSONPlaceholder',
    description: 'Free fake REST API endpoints for rapid frontend prototyping and testing.',
    url: 'https://jsonplaceholder.typicode.com',
    category: 'APIs & Auth',
    tags: ['REST', 'Mocking'],
  },
  {
    title: 'Auth.js (NextAuth)',
    description: 'Flexible open-source authentication supporting OAuth, passkeys, and JWT sessions.',
    url: 'https://authjs.dev',
    category: 'APIs & Auth',
    tags: ['OAuth', 'JWT', 'Security'],
  },
  {
    title: 'Neon Serverless Postgres',
    description: 'Branchable serverless PostgreSQL with autoscaling and instant preview databases.',
    url: 'https://neon.tech',
    category: 'Databases',
    tags: ['PostgreSQL', 'Serverless'],
  },
  {
    title: 'Upstash Redis',
    description: 'HTTP/REST serverless Redis ideal for edge rate limiting and low-latency caching.',
    url: 'https://upstash.com',
    category: 'Databases',
    tags: ['Redis', 'Rate Limiting'],
  },
  {
    title: 'MongoDB Atlas',
    description: 'Managed multi-cloud document database with full-text and vector search.',
    url: 'https://www.mongodb.com/atlas',
    category: 'Databases',
    tags: ['NoSQL', 'Vector Search'],
  },
  {
    title: 'Vercel Platform',
    description: 'Zero-config edge hosting optimized for Next.js App Router, ISR, and serverless functions.',
    url: 'https://vercel.com',
    category: 'Hosting & Infra',
    tags: ['Next.js', 'Edge'],
  },
  {
    title: 'Cloudflare Pages & Workers',
    description: 'Global edge compute with generous bandwidth and R2 object storage.',
    url: 'https://workers.cloudflare.com',
    category: 'Hosting & Infra',
    tags: ['Edge', 'CDN'],
  },
  {
    title: 'Vitest',
    description: 'Blazing-fast Vite-native unit testing framework with Jest-compatible assertions.',
    url: 'https://vitest.dev',
    category: 'Testing & Perf',
    tags: ['Testing', 'TypeScript'],
  },
  {
    title: 'Playwright',
    description: 'Reliable cross-browser end-to-end testing by Microsoft for Chromium, WebKit, and Firefox.',
    url: 'https://playwright.dev',
    category: 'Testing & Perf',
    tags: ['E2E', 'Automation'],
  },
  {
    title: 'PageSpeed Insights',
    description: 'Measure real-world Chrome UX Report Core Web Vitals (LCP, INP, CLS) and Lighthouse audits.',
    url: 'https://pagespeed.web.dev',
    category: 'Testing & Perf',
    tags: ['SEO', 'Core Web Vitals'],
  },
]

export function getTemplateBySlug(slug: string): TemplateRegistryItem | undefined {
  return TEMPLATES_REGISTRY.find((t) => t.slug === slug)
}

export function getCollectionBySlug(slug: string): CollectionPack | undefined {
  return COLLECTIONS_REGISTRY.find((c) => c.slug === slug)
}
