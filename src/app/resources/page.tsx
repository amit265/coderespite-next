import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { ResourcesClient } from '@/components/workspace/ResourcesClient'
import { buildPageMetadata } from '@/lib/seo'
import { RESOURCES_REGISTRY } from '@/lib/data/hubs-data'
import { Library } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Developer Resource Library — Curated APIs, Icons, DBs & Tools',
  description:
    'Curated directory of production-grade open-source libraries, icon sets, serverless databases, AI APIs, hosting platforms, and performance testing tools.',
  path: '/resources',
  keywords: ['developer resources', 'free apis', 'serverless postgres', 'icon libraries'],
})

export default function ResourcesPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Resource Library', href: '/resources' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold">
          <Library className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{RESOURCES_REGISTRY.length} Vetted Tools &amp; Services</span>
        </div>
        <GradientHeading as="h1">Resource Library</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Curated directory of developer libraries, UI primitives, free AI inference tiers, serverless databases, and testing frameworks to ship faster.
        </p>
      </header>

      <ResourcesClient />

      <RelatedResources topics={['nextjs', 'performance', 'ai-engineering']} excludeHref="/resources" />
    </div>
  )
}
