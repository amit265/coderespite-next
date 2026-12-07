import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo'
import { COLLECTIONS_REGISTRY } from '@/lib/data/hubs-data'
import { FolderHeart, ArrowRight } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Curated Developer Collections & Toolkits',
  description:
    'Launch curated developer packs grouped by workflow: Frontend Toolkit, Backend & Database Pack, AI Engineering Toolkit, Technical SEO Pack, Interview Prep Pack, and PDF/Productivity Pack.',
  path: '/collections',
  keywords: ['frontend toolkit', 'backend toolkit', 'ai toolkit', 'seo developer pack'],
})

export default function CollectionsHubPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: 'Curated Developer Collections & Toolkits',
          description: 'Workflow-grouped packs of tools, templates, guides, and AI assistants.',
          path: '/collections',
          items: COLLECTIONS_REGISTRY.map((c) => ({
            name: c.title,
            href: `/collections/${c.slug}`,
          })),
        })}
      />
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Collections', href: '/collections' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold">
          <FolderHeart className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{COLLECTIONS_REGISTRY.length} Workflow Toolkits</span>
        </div>
        <GradientHeading as="h1">Curated Collections</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Accelerate engineering workflows by launching tools, templates, guides, and AI assistants bundled by real developer scenarios.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COLLECTIONS_REGISTRY.map((col) => (
          <Card key={col.slug} className="flex flex-col justify-between group h-full hover:border-violet-500/25">
            <CardHeader className="space-y-3 pb-4">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg border ${col.accent} flex items-center justify-center`}>
                  <FolderHeart className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-secondary text-muted-foreground border border-border/40 tracking-wider">
                  {col.items.length} Resources
                </span>
              </div>
              <div className="space-y-1.5">
                <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {col.title}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {col.description}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href={`/collections/${col.slug}`} className="block">
                <Button variant="secondary" size="sm" className="w-full">
                  <span>Explore Collection</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <RelatedResources topics={['react', 'nextjs', 'seo']} excludeHref="/collections" />
    </div>
  )
}
