import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import { TOOLS_REGISTRY } from '@/lib/data/tools-data'
import { AI_REGISTRY } from '@/lib/data/ai-data'
import {
  TEMPLATES_REGISTRY,
  PROXIED_HUBS,
  COLLECTIONS_REGISTRY,
} from '@/lib/data/hubs-data'
import { getAllTopics } from '@/lib/graph'
import { getAllProjects } from '@/lib/search-index'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const today = new Date().toISOString().split('T')[0]

  const coreRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/tools', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/ai', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/learn', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/learn/playground', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/learn/quiz', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/debug', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/templates', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/career', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/career/interview-prep', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/career/resume-review', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/career/roadmaps', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/career/salary-guides', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/collections', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/resources', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/projects', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/apps', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
  ].map((item) => ({
    url: absoluteUrl(item.path),
    lastModified: today,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }))

  const toolEntries = TOOLS_REGISTRY.map((tool) => ({
    url: absoluteUrl(tool.href),
    lastModified: today,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const aiEntries = AI_REGISTRY.map((assistant) => ({
    url: absoluteUrl(assistant.href),
    lastModified: today,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const templateEntries = TEMPLATES_REGISTRY.map((tpl) => ({
    url: absoluteUrl(tpl.href),
    lastModified: today,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const proxiedEntries = PROXIED_HUBS.flatMap((hub) => [
    {
      url: absoluteUrl(hub.href),
      lastModified: today,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...hub.subLinks.map((sub) => ({
      url: absoluteUrl(sub.href),
      lastModified: today,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ])

  const collectionEntries = COLLECTIONS_REGISTRY.map((col) => ({
    url: absoluteUrl(`/collections/${col.slug}`),
    lastModified: today,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const topicEntries = getAllTopics().map((topic) => ({
    url: absoluteUrl(`/topic/${topic.slug}`),
    lastModified: today,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  const [learnDocs, debugDocs] = await Promise.all([
    getAllFilesFrontMatter('learn'),
    getAllFilesFrontMatter('debug'),
  ])

  const learnEntries = learnDocs.map((doc) => ({
    url: absoluteUrl(`/learn/${doc.slug}`),
    lastModified: doc.date || today,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const debugEntries = debugDocs.map((doc) => ({
    url: absoluteUrl(`/debug/${doc.slug}`),
    lastModified: doc.date || today,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const projectEntries = getAllProjects().map((project) => ({
    url: absoluteUrl(`/projects/${project.path}`),
    lastModified: today,
    changeFrequency: 'yearly' as const,
    priority: 0.65,
  }))

  const combined = [
    ...coreRoutes,
    ...toolEntries,
    ...aiEntries,
    ...proxiedEntries,
    ...templateEntries,
    ...collectionEntries,
    ...topicEntries,
    ...learnEntries,
    ...debugEntries,
    ...projectEntries,
  ]

  const seen = new Set<string>()
  return combined.filter((entry) => {
    if (seen.has(entry.url)) return false
    seen.add(entry.url)
    return true
  })
}
