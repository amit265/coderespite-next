import fs from 'fs'
import path from 'path'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import { TOOLS_REGISTRY } from '@/lib/data/tools-data'
import { AI_REGISTRY } from '@/lib/data/ai-data'
import {
  TEMPLATES_REGISTRY,
  PROXIED_HUBS,
  COLLECTIONS_REGISTRY,
} from '@/lib/data/hubs-data'
import { getAllTopics } from '@/lib/graph'
import type { ProjectsData, Project } from '@/lib/types'

export interface SearchEntry {
  title: string
  description: string
  href: string
  category:
    | 'Utilities'
    | 'AI Workspace'
    | 'Learning Hub'
    | 'Debug Hub'
    | 'Templates'
    | 'Collections'
    | 'Topic Hubs'
    | 'Suites'
    | 'Career'
    | 'Projects'
  keywords?: string
}

export function getAllProjects(): Array<Project & { category: string }> {
  const dataPath = path.join(process.cwd(), 'data', 'projects.json')
  if (!fs.existsSync(dataPath)) return []
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8')) as ProjectsData
  const list: Array<Project & { category: string }> = []
  for (const [category, items] of Object.entries(data)) {
    if (!items) continue
    for (const item of items) {
      list.push({ ...item, category })
    }
  }
  return list
}

export function getProjectBySlug(slug: string): (Project & { category: string }) | undefined {
  return getAllProjects().find((p) => p.path === slug)
}

export async function buildUnifiedSearchIndex(): Promise<SearchEntry[]> {
  const [learnDocs, debugDocs] = await Promise.all([
    getAllFilesFrontMatter('learn'),
    getAllFilesFrontMatter('debug'),
  ])

  const projects = getAllProjects()

  const entries: SearchEntry[] = [
    ...TOOLS_REGISTRY.map((t) => ({
      title: t.title,
      description: t.description,
      href: t.href,
      category: 'Utilities' as const,
      keywords: [...t.keywords, ...t.topics].join(' '),
    })),
    ...AI_REGISTRY.map((a) => ({
      title: a.title,
      description: a.description,
      href: a.href,
      category: 'AI Workspace' as const,
      keywords: [...a.keywords, ...a.topics].join(' '),
    })),
    ...PROXIED_HUBS.map((h) => ({
      title: h.title,
      description: h.description,
      href: h.href,
      category: 'Suites' as const,
      keywords: h.keywords.join(' '),
    })),
    ...learnDocs.map((doc) => ({
      title: doc.title,
      description: doc.description || 'Structured engineering learning guide.',
      href: `/learn/${doc.slug}`,
      category: 'Learning Hub' as const,
      keywords: [doc.category || '', ...(doc.tags || [])].join(' '),
    })),
    {
      title: 'Live HTML/CSS/JS Playground',
      description: 'Interactive client-side sandbox for testing HTML, CSS, and JavaScript.',
      href: '/learn/playground',
      category: 'Learning Hub',
      keywords: 'playground sandbox html css javascript',
    },
    {
      title: 'Technical Mini Quizzes',
      description: 'Active-recall developer quizzes covering React, TypeScript, and System Design.',
      href: '/learn/quiz',
      category: 'Learning Hub',
      keywords: 'quiz flashcards interview prep react typescript',
    },
    ...debugDocs.map((doc) => ({
      title: doc.title,
      description: doc.description || 'Verified error root-cause and fix manual.',
      href: `/debug/${doc.slug}`,
      category: 'Debug Hub' as const,
      keywords: [doc.category || '', ...(doc.tags || [])].join(' '),
    })),
    ...TEMPLATES_REGISTRY.map((tpl) => ({
      title: tpl.title,
      description: tpl.description,
      href: tpl.href,
      category: 'Templates' as const,
      keywords: [...tpl.keywords, ...tpl.topics].join(' '),
    })),
    ...COLLECTIONS_REGISTRY.map((col) => ({
      title: col.title,
      description: col.description,
      href: `/collections/${col.slug}`,
      category: 'Collections' as const,
    })),
    ...getAllTopics().map((topic) => ({
      title: `${topic.name} Ecosystem Hub`,
      description: topic.description,
      href: `/topic/${topic.slug}`,
      category: 'Topic Hubs' as const,
      keywords: topic.slug,
    })),
    {
      title: 'Career Center',
      description: 'Mock interviews, roadmaps, ATS resume audits, and salary benchmarks.',
      href: '/career',
      category: 'Career',
    },
    {
      title: 'Engineering Roadmaps',
      description: 'Structured learning tracks for Frontend and Distributed Systems engineers.',
      href: '/career/roadmaps',
      category: 'Career',
    },
    {
      title: 'Interview Questions Bank',
      description: 'Frontend, React, Next.js, SQL, and System Design interview preparation.',
      href: '/career/interview-prep',
      category: 'Career',
    },
    {
      title: 'ATS Resume Optimizer',
      description: 'Score resume keywords, action verbs, and measurable metrics against job specs.',
      href: '/career/resume-review',
      category: 'Career',
    },
    {
      title: 'Software Engineering Salary Guides',
      description: 'Compare base salary, equity, and total compensation across roles and regions.',
      href: '/career/salary-guides',
      category: 'Career',
    },
    {
      title: 'Resource Library',
      description: 'Curated directory of developer icons, databases, AI APIs, and hosting platforms.',
      href: '/resources',
      category: 'Suites',
    },
    {
      title: 'Mobile Apps Lab',
      description: 'Android and iOS developer learning and utility apps built by CodeRespite.',
      href: '/apps',
      category: 'Suites',
      keywords: 'android ios mobile app meowgrammer',
    },
    {
      title: 'Personal Cockpit Dashboard',
      description: 'Saved bookmarks, recently used tools, and workbench preferences.',
      href: '/dashboard',
      category: 'Suites',
    },
    ...projects.slice(0, 40).map((p) => ({
      title: p.title,
      description: p.description,
      href: `/projects/${p.path}`,
      category: 'Projects' as const,
      keywords: p.category,
    })),
  ]

  return entries
}
