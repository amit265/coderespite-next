import { absoluteUrl, siteConfig } from '@/lib/seo'
import { TOOLS_REGISTRY } from '@/lib/data/tools-data'
import { AI_REGISTRY } from '@/lib/data/ai-data'
import { COLLECTIONS_REGISTRY, PROXIED_HUBS, TEMPLATES_REGISTRY } from '@/lib/data/hubs-data'
import { getAllTopics } from '@/lib/graph'
import { getAllFilesFrontMatter } from '@/lib/mdx'

export const dynamic = 'force-static'

export async function GET() {
  const [learnDocs, debugDocs] = await Promise.all([
    getAllFilesFrontMatter('learn'),
    getAllFilesFrontMatter('debug'),
  ])
  const topics = getAllTopics()

  const lines: string[] = [
    `# ${siteConfig.title}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `Canonical URL: ${siteConfig.url}`,
    `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    `RSS Feed: ${absoluteUrl('/feed.xml')}`,
    '',
    '## Core Hubs',
    `- [Homepage](${siteConfig.url})`,
    `- [Developer Utilities Catalog](${absoluteUrl('/tools')})`,
    `- [AI Developer Workspace](${absoluteUrl('/ai')})`,
    `- [Engineering Learning Hub](${absoluteUrl('/learn')})`,
    `- [Engineering Debug Hub](${absoluteUrl('/debug')})`,
    `- [Developer Templates](${absoluteUrl('/templates')})`,
    `- [Career Center](${absoluteUrl('/career')})`,
    `- [Curated Collections](${absoluteUrl('/collections')})`,
    `- [About CodeRespite](${absoluteUrl('/about')})`,
    '',
    `## Browser Developer Utilities (${TOOLS_REGISTRY.length})`,
    ...TOOLS_REGISTRY.map(
      (t) => `- [${t.title}](${absoluteUrl(t.href)}): ${t.description}`
    ),
    '',
    `## AI Assistants (${AI_REGISTRY.length})`,
    ...AI_REGISTRY.map(
      (a) => `- [${a.title}](${absoluteUrl(a.href)}): ${a.description}`
    ),
    '',
    `## Integrated App Suites (${PROXIED_HUBS.length})`,
    ...PROXIED_HUBS.flatMap((hub) => [
      `- [${hub.title}](${absoluteUrl(hub.href)}): ${hub.description}`,
      ...hub.subLinks.map((sub) => `  - [${sub.title}](${absoluteUrl(sub.href)})`),
    ]),
    '',
    `## Learning Guides (${learnDocs.length})`,
    ...learnDocs.map(
      (doc) =>
        `- [${doc.title}](${absoluteUrl(`/learn/${doc.slug}`)}): ${
          doc.description || doc.summary || doc.title
        }`
    ),
    '',
    `## Debugging Manuals (${debugDocs.length})`,
    ...debugDocs.map(
      (doc) =>
        `- [${doc.title}](${absoluteUrl(`/debug/${doc.slug}`)}): ${
          doc.description || doc.summary || doc.title
        }`
    ),
    '',
    `## Developer Templates (${TEMPLATES_REGISTRY.length})`,
    ...TEMPLATES_REGISTRY.map(
      (tpl) => `- [${tpl.title}](${absoluteUrl(tpl.href)}): ${tpl.description}`
    ),
    '',
    `## Topic Clusters (${topics.length})`,
    ...topics.map(
      (topic) =>
        `- [${topic.name} Ecosystem](${absoluteUrl(`/topic/${topic.slug}`)}): ${topic.description}`
    ),
    '',
    `## Curated Toolkits (${COLLECTIONS_REGISTRY.length})`,
    ...COLLECTIONS_REGISTRY.map(
      (col) =>
        `- [${col.title}](${absoluteUrl(`/collections/${col.slug}`)}): ${col.description}`
    ),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
