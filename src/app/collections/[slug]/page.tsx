import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo'
import { COLLECTIONS_REGISTRY, getCollectionBySlug } from '@/lib/data/hubs-data'
import { ArrowRight, FolderHeart } from 'lucide-react'

export function generateStaticParams() {
  return COLLECTIONS_REGISTRY.map((col) => ({
    slug: col.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) {
    return { title: 'Collection Not Found' }
  }

  return buildPageMetadata({
    title: collection.title,
    description: collection.metaDescription,
    path: `/collections/${collection.slug}`,
    keywords: [collection.title.toLowerCase(), 'developer toolkit', 'coderespite collection'],
    useRouteOgImage: true,
  })
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)

  if (!collection) {
    notFound()
  }

  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: collection.title,
          description: collection.description,
          path: `/collections/${collection.slug}`,
          items: collection.items.map((item) => ({ name: item.title, href: item.href })),
        })}
      />
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs
          items={[
            { name: 'Collections', href: '/collections' },
            { name: collection.title, href: `/collections/${collection.slug}` },
          ]}
        />
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${collection.accent} text-xs font-semibold uppercase tracking-wider font-mono`}
        >
          <FolderHeart className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Curated Collection Toolkit</span>
        </div>
        <GradientHeading as="h1">{collection.title}</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          {collection.description} Launch individual tools, guides, and assistants below.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {collection.items.map((item) => (
          <Card
            key={item.href}
            className="flex flex-col justify-between group h-full hover:border-violet-500/20"
          >
            <CardHeader className="space-y-3 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase bg-secondary text-muted-foreground border border-border/40 tracking-wider">
                  {item.type}
                </span>
              </div>
              <div className="space-y-1.5">
                <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </CardTitle>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href={item.href} className="block">
                <Button variant="secondary" size="sm" className="w-full">
                  <span>Launch Resource</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <RelatedResources
        topics={['react', 'nodejs', 'seo']}
        excludeHref={`/collections/${collection.slug}`}
      />
    </div>
  )
}
