import type { NextRequest } from 'next/server'
import { renderOgCard } from '@/lib/og-card'
import { getFileBySlug } from '@/lib/mdx'
import { getToolBySlug } from '@/lib/data/tools-data'
import { getAIBySlug } from '@/lib/data/ai-data'
import { getTemplateBySlug } from '@/lib/data/hubs-data'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const kind = searchParams.get('kind') || ''
  const slug = searchParams.get('slug') || ''

  let response: Response

  if (kind === 'tool') {
    const tool = getToolBySlug(slug)
    response = tool
      ? renderOgCard({
          title: tool.title,
          eyebrow: `Developer Utility • ${tool.category}`,
          subtitle: tool.description,
          accentHex: '#3b82f6',
        })
      : renderOgCard({ title: 'CodeRespite Developer Utilities', eyebrow: 'Utilities' })
  } else if (kind === 'ai') {
    const ai = getAIBySlug(slug)
    response = ai
      ? renderOgCard({
          title: ai.title,
          eyebrow: `AI Workspace • ${ai.category}`,
          subtitle: ai.description,
          accentHex: '#8b5cf6',
        })
      : renderOgCard({ title: 'CodeRespite AI Workspace', eyebrow: 'AI Assistants' })
  } else if (kind === 'template') {
    const tpl = getTemplateBySlug(slug)
    response = tpl
      ? renderOgCard({
          title: tpl.title,
          eyebrow: `Developer Template • ${tpl.category}`,
          subtitle: tpl.description,
          accentHex: '#06b6d4',
        })
      : renderOgCard({ title: 'CodeRespite Template Library', eyebrow: 'Templates' })
  } else if ((kind === 'learn' || kind === 'debug') && slug) {
    try {
      const safeSegments = slug
        .split('/')
        .map((s) => s.trim())
        .filter((s) => s && !s.includes('..'))
      const doc = await getFileBySlug(kind, safeSegments)
      response = renderOgCard({
        title: doc.frontMatter.title,
        eyebrow: `${kind === 'debug' ? 'Debug Manual' : 'Engineering Guide'} • ${
          doc.frontMatter.category || kind
        }`,
        subtitle: doc.frontMatter.description || doc.frontMatter.summary,
        accentHex: kind === 'debug' ? '#f43f5e' : '#10b981',
      })
    } catch {
      response = renderOgCard({
        title: kind === 'debug' ? 'CodeRespite Debug Hub' : 'CodeRespite Learning Hub',
        eyebrow: kind === 'debug' ? 'Troubleshooting' : 'Learning Hub',
      })
    }
  } else {
    response = renderOgCard({
      title: 'CodeRespite Developer Cockpit',
      eyebrow: 'coderespite.in',
      subtitle: 'Offline Developer Utilities, AI Coding Assistants & Engineering Guides.',
    })
  }

  const headers = new Headers(response.headers)
  headers.set('Cache-Control', 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400')
  return new Response(response.body, { status: response.status, headers })
}
