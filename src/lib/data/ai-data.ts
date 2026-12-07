import type { FAQItem } from '@/lib/types'

export interface AIModeOption {
  id: string
  label: string
}

export interface AIRegistryItem {
  slug: string
  href: string
  title: string
  shortTitle: string
  description: string
  metaDescription: string
  category: 'Code & Architecture' | 'Quality & Security' | 'Docs & Prompts' | 'Career'
  topics: string[]
  keywords: string[]
  color: string
  inputLabel: string
  placeholder: string
  sampleInput: string
  actionLabel: string
  modes?: AIModeOption[]
  systemPrompt: string
  seoIntro: string
  faqs: FAQItem[]
  relatedSlugs: string[]
}

export const AI_REGISTRY: AIRegistryItem[] = [
  {
    slug: 'code-explainer',
    href: '/ai/code-explainer',
    title: 'AI Code Explainer & Reviewer',
    shortTitle: 'Code Explainer',
    description:
      'Deconstruct complex functions line by line or run structural code reviews for bugs, edge cases, and Big-O complexity.',
    metaDescription:
      'Free AI Code Explainer and Reviewer. Analyze TypeScript, JavaScript, Python, Go, or SQL snippets with line-by-line breakdowns and complexity reviews.',
    category: 'Code & Architecture',
    topics: ['typescript', 'javascript', 'react'],
    keywords: ['ai code explainer', 'ai code reviewer', 'explain code online'],
    color: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
    inputLabel: 'PASTE_SOURCE_CODE',
    placeholder: 'Paste a function, hook, or module to explain or review...',
    sampleInput: `async function fetchWithRetry(url: string, retries = 3) {\n  for (let i = 0; i < retries; i++) {\n    try {\n      const res = await fetch(url);\n      if (res.ok) return await res.json();\n    } catch (err) {\n      if (i === retries - 1) throw err;\n    }\n  }\n}`,
    actionLabel: 'Analyze Code',
    modes: [
      { id: 'explain', label: 'Explain Logic' },
      { id: 'review', label: 'Review for Bugs' },
    ],
    systemPrompt:
      'You are a senior software engineer. Provide a concise, accurate technical analysis in Markdown with headings for Overview, Step-by-Step Execution, Edge Cases / Bugs, Time & Space Complexity, and Improved Example (if applicable).',
    seoIntro:
      'Understanding unfamiliar legacy functions or reviewing pull requests quickly requires separating control flow, async boundaries, and hidden side effects. Paste any snippet to generate structured explanations or bug reviews powered by Llama 3.3 70B via Groq (BYOK/server) with instant local fallback heuristics.',
    faqs: [
      {
        question: 'How does CodeRespite AI Workspace work?',
        answer:
          'You can use your own free Groq API key (stored only in your browser) or the configured server endpoint for full Llama 3.3 70B inference, with an instant local static analyzer fallback when offline.',
      },
    ],
    relatedSlugs: ['/tools/diff-checker', '/ai/bug-analyzer', '/learn/typescript/tsconfig-guide'],
  },
  {
    slug: 'api-docs',
    href: '/ai/api-docs',
    title: 'AI API Documentation Builder',
    shortTitle: 'API Doc Builder',
    description:
      'Generate OpenAPI 3.1 YAML or clean Markdown API documentation directly from Express, Next.js, or FastAPI route handlers.',
    metaDescription:
      'Generate OpenAPI 3.1 YAML specs and Markdown REST API docs from Next.js, Express, or FastAPI routes with AI, client-side BYOK, and curl examples.',
    category: 'Docs & Prompts',
    topics: ['nodejs', 'nextjs', 'typescript'],
    keywords: ['api documentation generator', 'openapi generator', 'swagger from code'],
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    inputLabel: 'ROUTE_HANDLER_CODE',
    placeholder: 'Paste your Express, Next.js Route Handler, or FastAPI endpoint...',
    sampleInput: `export async function POST(req: Request) {\n  const { email, role } = await req.json();\n  if (!email) return Response.json({ error: 'Email required' }, { status: 400 });\n  return Response.json({ id: 'usr_123', email, role: role ?? 'member' }, { status: 201 });\n}`,
    actionLabel: 'Generate API Docs',
    modes: [
      { id: 'markdown', label: 'Markdown Docs' },
      { id: 'openapi', label: 'OpenAPI 3.1 YAML' },
    ],
    systemPrompt:
      'You are a staff API architect. Generate accurate REST API documentation (or OpenAPI 3.1 YAML if requested) detailing endpoint method, parameters, request schema, response codes, and curl examples.',
    seoIntro:
      'Keep REST endpoints documented without manually writing repetitive YAML schemas. Extract request parameters, status codes, and example curl requests directly from handler code.',
    faqs: [
      {
        question: 'Does it support Next.js App Router route handlers?',
        answer:
          'Yes—paste GET/POST/PUT/DELETE route.ts handlers, Express routes, or FastAPI functions.',
      },
    ],
    relatedSlugs: ['/templates/api-docs', '/tools/yaml-formatter', '/tools/json-formatter'],
  },
  {
    slug: 'unit-test',
    href: '/ai/unit-test',
    title: 'AI Unit Test Generator',
    shortTitle: 'Unit Test Generator',
    description:
      'Generate Jest, Vitest, or PyTest unit test suites covering happy paths, edge cases, and error assertions.',
    metaDescription:
      'Generate Jest, Vitest, and PyTest unit tests for functions and React hooks with AI. Cover boundary inputs, async failures, and mocks.',
    category: 'Quality & Security',
    topics: ['testing', 'typescript', 'react'],
    keywords: ['ai unit test generator', 'jest test generator', 'vitest generator', 'pytest ai'],
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    inputLabel: 'FUNCTION_OR_MODULE',
    placeholder: 'Paste the function, utility, or React component to test...',
    sampleInput: `export function calculateDiscount(price: number, pct: number): number {\n  if (price < 0 || pct < 0 || pct > 100) throw new Error('Invalid input');\n  return Number((price * (1 - pct / 100)).toFixed(2));\n}`,
    actionLabel: 'Generate Test Suite',
    modes: [
      { id: 'jest', label: 'Jest / Vitest' },
      { id: 'pytest', label: 'PyTest' },
    ],
    systemPrompt:
      'You are a QA automation engineer. Write thorough, idiomatic unit tests for the requested framework covering valid inputs, boundary values, null/empty inputs, and async error handling.',
    seoIntro:
      'Eliminate boilerplate test scaffolding and surface missing edge-case assertions. Generate runnable Jest, Vitest, or PyTest suites directly from source functions.',
    faqs: [
      {
        question: 'Which test assertions should I verify manually?',
        answer:
          'Always verify external module mock paths and business-domain edge cases before committing generated tests.',
      },
    ],
    relatedSlugs: ['/ai/code-explainer', '/ai/bug-analyzer', '/templates/react-starter'],
  },
  {
    slug: 'sql-generator',
    href: '/ai/sql-generator',
    title: 'AI SQL & MongoDB Query Generator',
    shortTitle: 'SQL Generator',
    description:
      'Convert plain-English reporting requirements into optimized PostgreSQL queries or MongoDB aggregation pipelines.',
    metaDescription:
      'Translate natural language into PostgreSQL SQL queries, joins, CTEs, and MongoDB aggregation pipelines with indexing tips.',
    category: 'Code & Architecture',
    topics: ['mongodb', 'system-design', 'nodejs'],
    keywords: ['ai sql generator', 'text to sql', 'mongodb aggregation generator'],
    color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    inputLabel: 'QUERY_REQUIREMENT',
    placeholder: 'Describe the tables and query goal (e.g. Top 10 customers by spend in last 30 days)...',
    sampleInput:
      'Find the top 10 active users who spent more than $100 across completed orders in the last 30 days, ordered by total spend descending.',
    actionLabel: 'Generate Query',
    modes: [
      { id: 'postgres', label: 'PostgreSQL' },
      { id: 'mongodb', label: 'MongoDB Aggregation' },
    ],
    systemPrompt:
      'You are a database performance engineer. Produce clean, injection-safe parameterized SQL (PostgreSQL) or MongoDB aggregation pipelines plus recommended indexes.',
    seoIntro:
      'Translate analytical requirements into indexed PostgreSQL joins, window functions, CTEs, or MongoDB $lookup pipelines without syntax guesswork.',
    faqs: [
      {
        question: 'Should generated queries be tested on staging data?',
        answer:
          'Yes—always run EXPLAIN ANALYZE on staging before executing analytical queries on production databases.',
      },
    ],
    relatedSlugs: ['/tools/sql-formatter', '/topic/mongodb', '/learn/systems/scaling'],
  },
  {
    slug: 'commit-msg',
    href: '/ai/commit-msg',
    title: 'AI Conventional Commit Message Creator',
    shortTitle: 'Commit Message Creator',
    description:
      'Draft semantic Conventional Commits (feat, fix, refactor, chore) and PR summaries from git diffs or change notes.',
    metaDescription:
      'Generate crisp Conventional Commit messages (feat, fix, refactor) and structured pull request summaries straight from git diffs using AI or client BYOK.',
    category: 'Docs & Prompts',
    topics: ['git'],
    keywords: ['conventional commit generator', 'git commit message ai', 'pr description generator'],
    color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    inputLabel: 'GIT_DIFF_OR_SUMMARY',
    placeholder: 'Paste git diff or summarize the files and behavior changed...',
    sampleInput:
      'Replaced fake MD5 substring with RFC 1321 implementation in hash-generator and removed external QR API call in qr-generator.',
    actionLabel: 'Draft Commit Message',
    modes: [
      { id: 'single', label: 'Single Commit' },
      { id: 'pr', label: 'PR Summary' },
    ],
    systemPrompt:
      'You are a maintainer following Conventional Commits v1.0.0. Output 3 concise commit options (type(scope): summary + optional body) or a structured PR summary.',
    seoIntro:
      'Clean commit histories power automated changelogs, semantic-release versioning, and fast git bisect debugging.',
    faqs: [
      {
        question: 'What prefixes follow Conventional Commits?',
        answer: 'feat:, fix:, docs:, style:, refactor:, perf:, test:, build:, ci:, and chore:.',
      },
    ],
    relatedSlugs: ['/tools/diff-checker', '/topic/git', '/templates/readme-template'],
  },
  {
    slug: 'interview-simulator',
    href: '/ai/interview-simulator',
    title: 'AI Technical Interview Simulator',
    shortTitle: 'Interview Simulator',
    description:
      'Practice interactive Frontend, Full-Stack, and System Design mock interviews with follow-up probing and rubric scoring.',
    metaDescription:
      'Interactive AI Mock Technical Interviewer for Frontend (React/Next.js) and Distributed System Design rounds with structured feedback.',
    category: 'Career',
    topics: ['system-design', 'react', 'nextjs'],
    keywords: ['ai mock interview', 'system design interview simulator', 'frontend interview practice'],
    color: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    inputLabel: 'CANDIDATE_RESPONSE',
    placeholder: 'Type your interview response...',
    sampleInput: 'React useLayoutEffect runs synchronously after DOM mutations before paint...',
    actionLabel: 'Send Answer',
    systemPrompt:
      'You are a senior staff interviewer conducting a technical interview. Evaluate the candidate answer concisely (strengths + gaps) and ask one sharp follow-up question.',
    seoIntro:
      'Rehearse explaining architectural trade-offs out loud before live engineering loops. Practice React internals, Next.js rendering, caching, sharding, and rate limiting with structured rubric feedback.',
    faqs: [
      {
        question: 'Want full voice/custom interview coaching?',
        answer:
          'Try our dedicated AI Interview Coach suite at /interview-coach-ai or practice daily on the CodeRespite mobile app.',
      },
    ],
    relatedSlugs: ['/interview-coach-ai', '/career/interview-prep', '/career/roadmaps'],
  },
  {
    slug: 'bug-analyzer',
    href: '/ai/bug-analyzer',
    title: 'AI Stacktrace & Bug Analyzer',
    shortTitle: 'Bug Analyzer',
    description:
      'Diagnose compiler errors, Next.js hydration mismatches, CORS failures, and runtime stacktraces with actionable fixes.',
    metaDescription:
      'Paste any JavaScript, TypeScript, React, Next.js, or Node.js stacktrace to diagnose the root cause and fix immediately.',
    category: 'Quality & Security',
    topics: ['react', 'nextjs', 'nodejs'],
    keywords: ['ai bug analyzer', 'stacktrace debugger', 'error message explainer'],
    color: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    inputLabel: 'ERROR_LOG_OR_STACKTRACE',
    placeholder: 'Paste your console error, stacktrace, or build log...',
    sampleInput:
      'Error: Hydration failed because the initial UI does not match what was rendered on the server. Expected server HTML to contain a matching <div>.',
    actionLabel: 'Diagnose Root Cause',
    systemPrompt:
      'You are a principal debugging engineer. Identify the exact error category, root cause, step-by-step fix, minimal code patch, and prevention guardrail.',
    seoIntro:
      'Turn cryptic stacktraces into structured root-cause explanations and clean patches without sifting through outdated issue threads.',
    faqs: [
      {
        question: 'Where can I find curated fixes for common errors?',
        answer:
          'Browse the Debug Hub (/debug) for verified step-by-step manuals on Hydration, CORS, NPM conflicts, and TypeScript compiler errors.',
      },
    ],
    relatedSlugs: ['/debug', '/debug/react/hydration-error', '/debug/web/cors-policy'],
  },
  {
    slug: 'readme-generator',
    href: '/ai/readme-generator',
    title: 'AI README.md Generator',
    shortTitle: 'README Generator',
    description:
      'Generate structured, GitHub-ready README.md documentation with installation, architecture, env vars, and usage blocks.',
    metaDescription:
      'Create professional open-source and SaaS README.md files with badges, setup scripts, and environment variable docs using AI.',
    category: 'Docs & Prompts',
    topics: ['git', 'nextjs'],
    keywords: ['ai readme generator', 'github readme maker', 'markdown docs generator'],
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    inputLabel: 'PROJECT_DESCRIPTION_AND_STACK',
    placeholder: 'Describe your project name, features, tech stack, and setup steps...',
    sampleInput:
      'Project: CodeRespite CLI — Next.js 16 & TypeScript toolkit offering offline JSON/JWT tools, MDX learning guides, and Groq AI assistants.',
    actionLabel: 'Generate README.md',
    systemPrompt:
      'You are a developer advocate. Write a crisp, scannable GitHub README.md with badges, overview, features, tech stack, local setup, env vars table, and license section.',
    seoIntro:
      'Great documentation turns visitors into GitHub stars and contributors. Generate clean Markdown READMEs tailored to your exact stack.',
    faqs: [
      {
        question: 'Can I preview the generated Markdown visually?',
        answer:
          'Yes—paste the generated README into our Markdown Live Previewer (/tools/markdown-preview) to inspect formatting.',
      },
    ],
    relatedSlugs: ['/templates/readme-template', '/templates/github-profile', '/tools/markdown-preview'],
  },
  {
    slug: 'regex-generator',
    href: '/ai/regex-generator',
    title: 'AI Regex Pattern Generator',
    shortTitle: 'Regex Generator',
    description:
      'Turn plain-English validation requirements into tested JavaScript/PCRE regular expressions with breakdown notes.',
    metaDescription:
      'Convert plain-English matching rules into tested JavaScript/PCRE regular expressions with ReDoS safety notes, group explanations, and live snippets.',
    category: 'Code & Architecture',
    topics: ['javascript', 'typescript'],
    keywords: ['ai regex generator', 'english to regex', 'regular expression builder'],
    color: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
    inputLabel: 'MATCHING_REQUIREMENT',
    placeholder: 'Describe what strings should match and what should be rejected...',
    sampleInput:
      'Match semantic version strings like v1.2.3 or 2.10.0-beta.1 with optional leading v and prerelease tag.',
    actionLabel: 'Build Regex Pattern',
    systemPrompt:
      'You are a compiler engineer. Output a clean regular expression, explain every token/group, note edge cases (ReDoS safety), and provide a JS test snippet.',
    seoIntro:
      'Avoid brittle copy-pasted regexes and catastrophic backtracking bugs. Generate transparent patterns with token-by-token explanations and verify them immediately in our Regex Tester.',
    faqs: [
      {
        question: 'How should I verify the generated regex?',
        answer:
          'Test positive and negative cases inside /tools/regex-tester before shipping to production validation.',
      },
    ],
    relatedSlugs: ['/tools/regex-tester', '/ai/code-explainer', '/ai/unit-test'],
  },
  {
    slug: 'prompt-optimizer',
    href: '/ai/prompt-optimizer',
    title: 'AI Prompt Optimizer',
    shortTitle: 'Prompt Optimizer',
    description:
      'Transform vague prompts into structured role-context-constraint-output LLM instructions for reliable JSON or code output.',
    metaDescription:
      'Transform rough drafts into production-ready LLM prompts with role framing, constraints, negative rules, and strict output schemas using AI or BYOK.',
    category: 'Docs & Prompts',
    topics: ['ai-engineering'],
    keywords: ['prompt optimizer', 'prompt engineering tool', 'improve chatgpt prompt'],
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    inputLabel: 'RAW_DRAFT_PROMPT',
    placeholder: 'Paste your rough prompt to optimize...',
    sampleInput: 'Write a React component for a sortable table that works fast.',
    actionLabel: 'Optimize Prompt',
    systemPrompt:
      'You are a prompt engineering specialist. Rewrite the draft prompt into an unambiguous, production-grade prompt featuring Role, Context, Explicit Constraints, Edge Cases, and Output Format.',
    seoIntro:
      'LLM quality depends directly on prompt clarity. Add structured role framing, explicit output schemas, and negative constraints to cut hallucinations.',
    faqs: [
      {
        question: 'Which models benefit from structured prompts?',
        answer:
          'Llama 3.3, GPT, Claude, and Gemini all produce significantly more consistent output when constraints and output formats are explicit.',
      },
    ],
    relatedSlugs: ['/ai/architecture', '/ai-writing', '/topic/ai-engineering'],
  },
  {
    slug: 'architecture',
    href: '/ai/architecture',
    title: 'AI System Architecture Assistant',
    shortTitle: 'Architecture Assistant',
    description:
      'Draft scalable system blueprints covering API gateways, caching tiers, databases, queues, and Mermaid diagrams.',
    metaDescription:
      'Design scalable backend and full-stack system architectures with database choices, caching, Mermaid diagrams, and failure modes.',
    category: 'Code & Architecture',
    topics: ['system-design', 'docker', 'mongodb'],
    keywords: ['system architecture ai', 'system design assistant', 'tech stack blueprint'],
    color: 'text-teal-500 bg-teal-500/10 border-teal-500/20',
    inputLabel: 'PRODUCT_SPECIFICATION',
    placeholder: 'Describe scale targets, traffic profile, latency SLA, and core features...',
    sampleInput:
      'Design a URL shortener and real-time analytics tracker serving 50M redirects/day with <20ms p99 latency.',
    actionLabel: 'Design Architecture',
    systemPrompt:
      'You are a principal distributed systems architect. Propose an architecture covering Data Model, Read/Write Paths, Caching & Queues, Scaling Bottlenecks, and a Mermaid flowchart.',
    seoIntro:
      'Evaluate trade-offs across SQL vs NoSQL, Redis read-through caching, async event queues, and CDN edge routing before writing infrastructure code.',
    faqs: [
      {
        question: 'Can I study system design fundamentals here?',
        answer: 'Yes—read our Distributed Systems Scaling guide in /learn/systems/scaling.',
      },
    ],
    relatedSlugs: ['/learn/systems/scaling', '/templates/docker-compose', '/ai/sql-generator'],
  },
  {
    slug: 'accessibility',
    href: '/ai/accessibility',
    title: 'AI WCAG Accessibility Auditor',
    shortTitle: 'Accessibility Audit',
    description:
      'Audit HTML/JSX snippets for WCAG 2.2 compliance, missing labels, heading hierarchy, keyboard focus, and ARIA pitfalls.',
    metaDescription:
      'Audit HTML5 and React JSX components with AI for WCAG 2.2 AA accessibility issues, semantic landmarks, keyboard focus traps, contrast, and ARIA roles.',
    category: 'Quality & Security',
    topics: ['react', 'css', 'performance'],
    keywords: ['wcag accessibility checker', 'aria audit tool', 'react accessibility review'],
    color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    inputLabel: 'HTML_OR_JSX_MARKUP',
    placeholder: 'Paste HTML or React JSX component markup to audit...',
    sampleInput: `<div onClick={handleOpen} className="btn"><img src="/icon.png" /></div>\n<input type="text" placeholder="Email address" />`,
    actionLabel: 'Run Accessibility Audit',
    systemPrompt:
      'You are an accessibility engineer specializing in WCAG 2.2 AA. Identify semantic HTML issues, keyboard/focus traps, missing labels, contrast risks, and provide corrected accessible markup.',
    seoIntro:
      'Accessible markup improves both screen-reader usability and SEO semantics. Catch clickable divs, missing form labels, and broken heading order early.',
    faqs: [
      {
        question: 'Should I use <div onClick> or <button>?',
        answer:
          'Always use native <button> for actions and <a href> for navigation so Enter/Space keyboard handling and focus work natively.',
      },
    ],
    relatedSlugs: ['/tools/color-picker', '/tools/html-preview', '/ai/code-explainer'],
  },
  {
    slug: 'resume-builder',
    href: '/ai/resume-builder',
    title: 'AI ATS Developer Resume Builder',
    shortTitle: 'ATS Resume Builder',
    description:
      'Transform project bullets into quantified, ATS-parseable software engineering resume summaries in clean Markdown.',
    metaDescription:
      'Build an ATS-optimized software engineer resume with quantified engineering metrics, strong action verbs, and clean recruiter-ready Markdown output.',
    category: 'Career',
    topics: ['career', 'ai-engineering'],
    keywords: ['ats developer resume builder', 'software engineer resume ai', 'tech resume bullets'],
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    inputLabel: 'EXPERIENCE_AND_SKILLS',
    placeholder: 'List your role, tech stack, and rough achievements to rewrite...',
    sampleInput:
      'Fullstack Developer (3 yrs). Built Next.js dashboard, reduced API response time with Redis caching, deployed Docker containers on AWS.',
    actionLabel: 'Build Resume Draft',
    systemPrompt:
      'You are a technical recruiter and staff engineer. Rewrite the candidate background into an ATS-friendly Markdown resume with strong action verbs and measurable impact placeholders.',
    seoIntro:
      'Recruiter screening relies on clear impact metrics, standard section headers, and role-relevant keywords rather than dense multi-column graphics.',
    faqs: [
      {
        question: 'Can I score my resume against a job description?',
        answer: 'Yes—test keyword alignment and ATS readiness in /career/resume-review.',
      },
    ],
    relatedSlugs: ['/career/resume-review', '/ai/cover-letter', '/career/salary-guides'],
  },
  {
    slug: 'security-review',
    href: '/ai/security-review',
    title: 'AI Security & OWASP Code Reviewer',
    shortTitle: 'Security Review',
    description:
      'Scan code snippets for XSS sinks, SQL injection, SSRF, hardcoded secrets, and unsafe JWT/auth handling.',
    metaDescription:
      'Audit JavaScript, TypeScript, Node.js, and SQL code for OWASP Top 10 vulnerabilities, XSS, SQL injection, and auth flaws.',
    category: 'Quality & Security',
    topics: ['security', 'nodejs', 'javascript'],
    keywords: ['ai security code review', 'owasp scanner', 'xss sqli code checker'],
    color: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    inputLabel: 'SOURCE_CODE_TO_AUDIT',
    placeholder: 'Paste API handler, SQL query, or React component for security review...',
    sampleInput: `app.get('/user', async (req, res) => {\n  const rows = await db.query("SELECT * FROM users WHERE email = '" + req.query.email + "'");\n  res.send('<div>' + rows[0].bio + '</div>');\n});`,
    actionLabel: 'Run Security Audit',
    systemPrompt:
      'You are an application security engineer. Audit the snippet against OWASP Top 10 (SQLi, XSS, SSRF, AuthN/Z, secret exposure), rate severity, and output remediated code.',
    seoIntro:
      'Identify injection sinks, missing authorization checks, and unsafe DOM writes before code reaches production.',
    faqs: [
      {
        question: 'Does AI security review replace static SAST or penetration testing?',
        answer:
          'No—treat it as a rapid pre-commit review layer alongside ESLint security rules, dependency audits, and parameterized queries.',
      },
    ],
    relatedSlugs: ['/tools/jwt-decoder', '/tools/hash-generator', '/debug/web/cors-policy'],
  },
  {
    slug: 'performance-review',
    href: '/ai/performance-review',
    title: 'AI Performance & Core Web Vitals Reviewer',
    shortTitle: 'Performance Review',
    description:
      'Analyze React components, loops, and database calls for N+1 queries, unnecessary re-renders, and Core Web Vitals bottlenecks.',
    metaDescription:
      'Optimize React component rendering, N+1 database loops, algorithmic Big-O complexity, and Next.js Core Web Vitals (LCP, INP, CLS) cleanly with AI.',
    category: 'Quality & Security',
    topics: ['performance', 'react', 'nextjs'],
    keywords: ['react performance audit', 'core web vitals optimizer', 'big o code optimizer'],
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    inputLabel: 'COMPONENT_OR_ALGORITHM',
    placeholder: 'Paste slow React component, loop, or API data-fetching logic...',
    sampleInput: `for (const user of users) {\n  const orders = await db.orders.findMany({ where: { userId: user.id } });\n  results.push({ ...user, orders });\n}`,
    actionLabel: 'Audit Performance',
    systemPrompt:
      'You are a web performance engineer. Diagnose algorithmic complexity, React re-render cascades, N+1 DB calls, or LCP/INP issues, and write an optimized refactor.',
    seoIntro:
      'Eliminate O(N^2) loops, waterfall fetches, and heavy client bundle re-renders to keep INP under 200ms and LCP under 2.5s.',
    faqs: [
      {
        question: 'Which metrics matter most for frontend UX and SEO?',
        answer: 'Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS).',
      },
    ],
    relatedSlugs: ['/tools/image-compressor', '/learn/react/state-management', '/topic/performance'],
  },
  {
    slug: 'cover-letter',
    href: '/ai/cover-letter',
    title: 'AI Engineering Cover Letter Builder',
    shortTitle: 'Cover Letter Builder',
    description:
      'Draft concise, high-signal engineering cover letters tailored to a target company and role requirements.',
    metaDescription:
      'Generate crisp, personalized software engineering cover letters focused on shipped systems, architecture metrics, and product impact using AI or BYOK.',
    category: 'Career',
    topics: ['career'],
    keywords: ['software engineer cover letter', 'ai cover letter builder', 'tech job application'],
    color: 'text-teal-500 bg-teal-500/10 border-teal-500/20',
    inputLabel: 'ROLE_AND_BACKGROUND',
    placeholder: 'Paste target role/company details and 2–3 key projects you shipped...',
    sampleInput:
      'Role: Senior Frontend Engineer at Acme Cloud. Built multi-tenant Next.js analytics workbench cutting bundle size by 42% and improving LCP to 1.4s.',
    actionLabel: 'Generate Cover Letter',
    systemPrompt:
      'You are a hiring manager. Write a crisp, jargon-free 3-paragraph engineering cover letter highlighting relevant shipped impact and motivation.',
    seoIntro:
      'Replace generic filler letters with short, concrete notes demonstrating technical ownership and product alignment.',
    faqs: [
      {
        question: 'How long should an engineering cover letter be?',
        answer: 'Keep it under 250–300 words so hiring managers can scan it in 20 seconds.',
      },
    ],
    relatedSlugs: ['/ai/resume-builder', '/career/resume-review', '/career/interview-prep'],
  },
]

export function getAIBySlug(slug: string): AIRegistryItem | undefined {
  return AI_REGISTRY.find((item) => item.slug === slug)
}
