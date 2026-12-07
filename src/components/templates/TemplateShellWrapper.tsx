import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { ToolPageShell } from '@/components/workspace/ToolPageShell'
import { getTemplateBySlug } from '@/lib/data/hubs-data'

export function TemplateShellWrapper({
  slug,
  children,
}: {
  slug: string
  children: ReactNode
}) {
  const tpl = getTemplateBySlug(slug)
  if (!tpl) notFound()

  return (
    <ToolPageShell
      title={tpl.title}
      description={tpl.description}
      pillarLabel={`Templates • ${tpl.category}`}
      breadcrumbs={[
        { name: 'Template Library', href: '/templates' },
        { name: tpl.title, href: tpl.href },
      ]}
      path={tpl.href}
      topics={tpl.topics}
      relatedSlugs={tpl.relatedSlugs}
      faqs={tpl.faqs}
      privacyBadge="Copy-ready open developer blueprint"
      appCategory="DeveloperApplication"
    >
      {children}
    </ToolPageShell>
  )
}
