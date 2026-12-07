import { TOOLS_REGISTRY } from '@/lib/data/tools-data'
import { AI_REGISTRY } from '@/lib/data/ai-data'
import { TEMPLATES_REGISTRY } from '@/lib/data/hubs-data'

export interface ResourceNode {
  title: string
  href: string
  type: 'Tool' | 'Assistant' | 'Guide' | 'Template' | 'Collection' | 'Hub'
  description?: string
}

export interface TopicNode {
  slug: string
  name: string
  description: string
  resources: ResourceNode[]
  relatedTopics: string[]
}

const TOPIC_DEFINITIONS: Record<
  string,
  { name: string; description: string; guides: ResourceNode[]; relatedTopics: string[] }
> = {
  react: {
    name: 'React',
    description:
      'Build component-driven interfaces with predictable rendering, hooks lifecycles, and hydration safety.',
    guides: [
      { title: 'Deep Dive into React State & Transitions', href: '/learn/react/state-management', type: 'Guide' },
      { title: 'Solving React Hydration Mismatch Errors', href: '/debug/react/hydration-error', type: 'Guide' },
      { title: 'Live HTML/CSS/JS Sandbox', href: '/learn/playground', type: 'Hub' },
      { title: 'Frontend Developer Toolkit', href: '/collections/frontend-toolkit', type: 'Collection' },
    ],
    relatedTopics: ['nextjs', 'typescript', 'javascript', 'performance'],
  },
  typescript: {
    name: 'TypeScript',
    description:
      'Enforce strict compile-time type safety across Next.js App Router, API handlers, and shared domain contracts.',
    guides: [
      { title: 'Mastering Strict TSConfig Options', href: '/learn/typescript/tsconfig-guide', type: 'Guide' },
      { title: 'Solving Strict TypeScript Errors (TS2322 & TS7006)', href: '/debug/typescript/strict-type-errors', type: 'Guide' },
    ],
    relatedTopics: ['javascript', 'react', 'nextjs', 'testing'],
  },
  javascript: {
    name: 'JavaScript',
    description:
      'Core browser APIs, async execution, regular expressions, JSON processing, and client-side utilities.',
    guides: [
      { title: 'Live HTML/CSS/JS Sandbox', href: '/learn/playground', type: 'Hub' },
      { title: 'Technical Mini Quizzes', href: '/learn/quiz', type: 'Hub' },
    ],
    relatedTopics: ['typescript', 'react', 'nodejs', 'security'],
  },
  nextjs: {
    name: 'Next.js',
    description:
      'Full-stack React framework combining Server Components, metadata SEO APIs, App Router, and edge caching.',
    guides: [
      { title: 'Next.js App Router & Server Components Guide', href: '/learn/nextjs/app-router-architecture', type: 'Guide' },
      { title: 'Solving React Hydration Mismatch Errors', href: '/debug/react/hydration-error', type: 'Guide' },
      { title: 'Fixing Next.js Dynamic Server Usage Errors', href: '/debug/nextjs/dynamic-server-usage', type: 'Guide' },
      { title: 'Debugging Next.js Server Action Serialization Errors', href: '/debug/nextjs/server-action-errors', type: 'Guide' },
    ],
    relatedTopics: ['react', 'seo', 'performance', 'typescript'],
  },
  nodejs: {
    name: 'Node.js & APIs',
    description:
      'High-throughput server runtimes, REST/OpenAPI contracts, authentication middleware, and package debugging.',
    guides: [
      { title: 'REST vs GraphQL vs tRPC Comparison Guide', href: '/learn/apis/rest-vs-graphql-vs-trpc', type: 'Guide' },
      { title: 'Resolving NPM ERESOLVE Dependency Conflicts', href: '/debug/package-managers/npm-conflicts', type: 'Guide' },
      { title: 'Fixing EADDRINUSE Port Already in Use Errors', href: '/debug/nodejs/port-in-use', type: 'Guide' },
      { title: 'Fixing Node.js Heap Out of Memory Errors', href: '/debug/nodejs/heap-out-of-memory', type: 'Guide' },
      { title: 'Backend Systems & Database Pack', href: '/collections/backend-toolkit', type: 'Collection' },
    ],
    relatedTopics: ['docker', 'mongodb', 'security', 'system-design'],
  },
  git: {
    name: 'Git & GitHub',
    description:
      'Version control workflows, semantic Conventional Commits, diffs, and standout GitHub repository documentation.',
    guides: [
      { title: 'Resolving Git Merge Conflicts & Detached HEAD', href: '/debug/git/merge-conflicts-and-detached-head', type: 'Guide' },
      { title: 'GitHub Profile README & Docs Standards', href: '/templates/github-profile', type: 'Template' },
    ],
    relatedTopics: ['docker', 'typescript', 'career'],
  },
  docker: {
    name: 'Docker & Containers',
    description:
      'Reproducible container environments for Node.js, PostgreSQL, Redis, and multi-service local stacks.',
    guides: [
      { title: 'Docker & Containerization Fundamentals', href: '/learn/docker/containers-for-developers', type: 'Guide' },
      { title: 'Fixing Docker Compose ECONNREFUSED Errors', href: '/debug/docker/connection-refused', type: 'Guide' },
      { title: 'Resolving NPM Dependency Conflicts', href: '/debug/package-managers/npm-conflicts', type: 'Guide' },
    ],
    relatedTopics: ['nodejs', 'system-design', 'mongodb'],
  },
  mongodb: {
    name: 'Databases & MongoDB',
    description:
      'Schema modeling, SQL query optimization, NoSQL aggregation pipelines, and database scaling.',
    guides: [
      { title: 'SQL Indexing & Query Optimization Guide', href: '/learn/databases/sql-indexing-guide', type: 'Guide' },
      { title: 'Fixing PostgreSQL Connection Pool Exhaustion', href: '/debug/databases/postgres-connection-pool', type: 'Guide' },
      { title: 'Distributed Systems Horizontal Scaling', href: '/learn/systems/scaling', type: 'Guide' },
    ],
    relatedTopics: ['system-design', 'nodejs', 'docker'],
  },
  security: {
    name: 'Web Security & Auth',
    description:
      'JWT verification, CORS headers, OWASP Top 10 defenses, cryptographic hashing, and client-side XSS sanitization.',
    guides: [
      { title: 'REST & JWT Authentication Architecture', href: '/learn/security/jwt-authentication-guide', type: 'Guide' },
      { title: 'HttpOnly Cookies vs JWT vs Sessions Compared', href: '/learn/security/cookies-vs-jwt-sessions', type: 'Guide' },
      { title: 'Fixing Node.js SSL Certificate Chain Errors', href: '/debug/web/ssl-certificate-errors', type: 'Guide' },
      { title: 'Solving CORS Policy Block Mismatches', href: '/debug/web/cors-policy', type: 'Guide' },
    ],
    relatedTopics: ['nodejs', 'javascript', 'nextjs'],
  },
  performance: {
    name: 'Performance & Core Web Vitals',
    description:
      'Optimize LCP, INP, CLS, image payloads, SVG size, and React render scheduling for instant web experiences.',
    guides: [
      { title: 'Core Web Vitals (LCP, INP, CLS) Field Guide', href: '/learn/performance/core-web-vitals', type: 'Guide' },
      { title: 'Deep Dive into React State & Transitions', href: '/learn/react/state-management', type: 'Guide' },
      { title: 'Fixing Node.js Heap Out of Memory Errors', href: '/debug/nodejs/heap-out-of-memory', type: 'Guide' },
    ],
    relatedTopics: ['nextjs', 'react', 'seo', 'css'],
  },
  'system-design': {
    name: 'System Design',
    description:
      'Load balancing, database sharding, caching topologies, message queues, and architecture interview prep.',
    guides: [
      { title: 'Distributed Systems Horizontal Scaling', href: '/learn/systems/scaling', type: 'Guide' },
      { title: 'REST vs GraphQL vs tRPC Architecture', href: '/learn/apis/rest-vs-graphql-vs-trpc', type: 'Guide' },
      { title: 'Interview Q&A Bank', href: '/career/interview-prep', type: 'Hub' },
      { title: 'Engineering Roadmaps', href: '/career/roadmaps', type: 'Hub' },
    ],
    relatedTopics: ['mongodb', 'docker', 'nodejs', 'career'],
  },
  seo: {
    name: 'Technical SEO',
    description:
      'Structured JSON-LD Schema.org data, Open Graph meta tags, XML sitemaps, and robots.txt directives.',
    guides: [
      { title: 'Technical SEO & Launch Pack', href: '/collections/seo-growth-pack', type: 'Collection' },
    ],
    relatedTopics: ['nextjs', 'performance', 'css'],
  },
  'ai-engineering': {
    name: 'AI Engineering',
    description:
      'Prompt optimization, LLM code review workflows, AI writing, and interview prep automation.',
    guides: [
      { title: 'AI Engineering Toolkit', href: '/collections/ai-toolkit', type: 'Collection' },
      { title: 'AI Writing Studio', href: '/ai-writing', type: 'Hub' },
    ],
    relatedTopics: ['typescript', 'nextjs', 'career'],
  },
  css: {
    name: 'CSS & Design Systems',
    description:
      'Modern CSS layouts, gradients, accessible contrast ratios, dark mode color schemes, and responsive typography.',
    guides: [
      { title: 'CSS Grid vs Flexbox Decision Cheat Sheet', href: '/learn/css/grid-vs-flexbox', type: 'Guide' },
      { title: 'WCAG 2.2 Developer Accessibility Checklist', href: '/learn/accessibility/wcag-developer-checklist', type: 'Guide' },
      { title: 'Frontend Developer Toolkit', href: '/collections/frontend-toolkit', type: 'Collection' },
    ],
    relatedTopics: ['react', 'performance', 'seo'],
  },
}

function buildKnowledgeGraph(): Record<string, TopicNode> {
  const graph: Record<string, TopicNode> = {}

  for (const [slug, def] of Object.entries(TOPIC_DEFINITIONS)) {
    const toolNodes: ResourceNode[] = TOOLS_REGISTRY.filter((t) =>
      t.topics.includes(slug)
    ).map((t) => ({
      title: t.title,
      href: t.href,
      type: 'Tool',
      description: t.description,
    }))

    const aiNodes: ResourceNode[] = AI_REGISTRY.filter((a) =>
      a.topics.includes(slug)
    ).map((a) => ({
      title: a.title,
      href: a.href,
      type: 'Assistant',
      description: a.description,
    }))

    const tplNodes: ResourceNode[] = TEMPLATES_REGISTRY.filter((tpl) =>
      tpl.topics.includes(slug)
    ).map((tpl) => ({
      title: tpl.title,
      href: tpl.href,
      type: 'Template',
      description: tpl.description,
    }))

    graph[slug] = {
      slug,
      name: def.name,
      description: def.description,
      resources: [...toolNodes, ...aiNodes, ...tplNodes, ...def.guides],
      relatedTopics: def.relatedTopics,
    }
  }

  return graph
}

export const KNOWLEDGE_GRAPH: Record<string, TopicNode> = buildKnowledgeGraph()

export function getTopicInfo(slug: string): TopicNode | undefined {
  return KNOWLEDGE_GRAPH[slug]
}

export function getAllTopics(): TopicNode[] {
  return Object.values(KNOWLEDGE_GRAPH)
}

export function getRelatedResources(
  topicOrHref: string,
  excludeHref?: string,
  limit = 6
): ResourceNode[] {
  const results: ResourceNode[] = []
  const seen = new Set<string>()
  if (excludeHref) seen.add(excludeHref)

  const directTopic = KNOWLEDGE_GRAPH[topicOrHref]
  if (directTopic) {
    for (const node of directTopic.resources) {
      if (!seen.has(node.href)) {
        seen.add(node.href)
        results.push(node)
      }
      if (results.length >= limit) return results
    }
  }

  // Fallback: match by href or search across topics
  for (const topic of Object.values(KNOWLEDGE_GRAPH)) {
    const containsSource = topic.resources.some((r) => r.href === topicOrHref || r.href === excludeHref)
    if (containsSource) {
      for (const node of topic.resources) {
        if (!seen.has(node.href)) {
          seen.add(node.href)
          results.push(node)
        }
        if (results.length >= limit) return results
      }
    }
  }

  return results
}

export function getResourcesForTopics(
  topics: string[],
  explicitSlugs: string[] = [],
  excludeHref?: string,
  limit = 6
): ResourceNode[] {
  const results: ResourceNode[] = []
  const seen = new Set<string>()
  if (excludeHref) seen.add(excludeHref)

  const allNodes: ResourceNode[] = [
    ...TOOLS_REGISTRY.map((t) => ({
      title: t.title,
      href: t.href,
      type: 'Tool' as const,
      description: t.description,
    })),
    ...AI_REGISTRY.map((a) => ({
      title: a.title,
      href: a.href,
      type: 'Assistant' as const,
      description: a.description,
    })),
    ...TEMPLATES_REGISTRY.map((tpl) => ({
      title: tpl.title,
      href: tpl.href,
      type: 'Template' as const,
      description: tpl.description,
    })),
    ...Object.values(KNOWLEDGE_GRAPH).flatMap((t) => t.resources),
  ]

  for (const href of explicitSlugs) {
    if (seen.has(href)) continue
    const found = allNodes.find((n) => n.href === href)
    if (found) {
      seen.add(found.href)
      results.push(found)
    }
    if (results.length >= limit) return results
  }

  for (const topic of topics) {
    const topicNode = KNOWLEDGE_GRAPH[topic]
    if (!topicNode) continue
    for (const node of topicNode.resources) {
      if (!seen.has(node.href)) {
        seen.add(node.href)
        results.push(node)
      }
      if (results.length >= limit) return results
    }
  }

  return results
}
