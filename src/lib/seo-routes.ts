import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo'
import { getToolBySlug } from '@/lib/data/tools-data'
import { getAIBySlug } from '@/lib/data/ai-data'
import { getTemplateBySlug } from '@/lib/data/hubs-data'

export function getToolMetadata(slug: string): Metadata {
  const tool = getToolBySlug(slug)
  if (!tool) return { title: 'Utility Not Found' }
  return buildPageMetadata({
    title: tool.title,
    description: tool.metaDescription,
    path: tool.href,
    keywords: tool.keywords,
  })
}

export function getAIMetadata(slug: string): Metadata {
  const ai = getAIBySlug(slug)
  if (!ai) return { title: 'AI Assistant Not Found' }
  return buildPageMetadata({
    title: ai.title,
    description: ai.metaDescription,
    path: ai.href,
    keywords: ai.keywords,
  })
}

export function getTemplateMetadata(slug: string): Metadata {
  const tpl = getTemplateBySlug(slug)
  if (!tpl) return { title: 'Template Not Found' }
  return buildPageMetadata({
    title: tpl.title,
    description: tpl.metaDescription,
    path: tpl.href,
    keywords: tpl.keywords,
  })
}
