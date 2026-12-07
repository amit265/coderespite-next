import { absoluteUrl, siteConfig } from '@/lib/seo'
import { getAllFilesFrontMatter } from '@/lib/mdx'

export const dynamic = 'force-static'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const [learnDocs, debugDocs] = await Promise.all([
    getAllFilesFrontMatter('learn'),
    getAllFilesFrontMatter('debug'),
  ])

  const entries = [
    ...learnDocs.map((doc) => ({
      title: doc.title,
      description: doc.description || doc.summary || doc.title,
      url: absoluteUrl(`/learn/${doc.slug}`),
      date: doc.date,
      category: doc.category || 'Engineering',
    })),
    ...debugDocs.map((doc) => ({
      title: doc.title,
      description: doc.description || doc.summary || doc.title,
      url: absoluteUrl(`/debug/${doc.slug}`),
      date: doc.date,
      category: `Debug • ${doc.category || 'Troubleshooting'}`,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const itemsXml = entries
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.url)}</link>
      <guid isPermaLink="true">${escapeXml(item.url)}</guid>
      <pubDate>${new Date(item.date).toUTCString()}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
    </item>`
    )
    .join('\n')

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.title)} — Engineering Guides &amp; Debug Hub</title>
    <link>${escapeXml(siteConfig.url)}</link>
    <atom:link href="${escapeXml(absoluteUrl('/feed.xml'))}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
