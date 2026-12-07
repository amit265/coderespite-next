import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { ToolPageShell } from '@/components/workspace/ToolPageShell'
import { getToolBySlug } from '@/lib/data/tools-data'

export function ToolShellWrapper({
  slug,
  children,
}: {
  slug: string
  children: ReactNode
}) {
  const tool = getToolBySlug(slug)
  if (!tool) notFound()

  return (
    <ToolPageShell
      title={tool.title}
      description={tool.description}
      pillarLabel={`Utilities • ${tool.category}`}
      breadcrumbs={[
        { name: 'Developer Utilities', href: '/tools' },
        { name: tool.shortTitle, href: tool.href },
      ]}
      path={tool.href}
      topics={tool.topics}
      relatedSlugs={tool.relatedSlugs}
      seoIntro={tool.seoIntro}
      howToUse={tool.howToUse}
      examples={tool.examples}
      faqs={tool.faqs}
    >
      {children}
    </ToolPageShell>
  )
}
