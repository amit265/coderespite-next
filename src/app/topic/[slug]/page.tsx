import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Box, FileCode, CheckSquare, Layers, Play, Compass, FolderHeart } from 'lucide-react'
import { getTopicInfo, getAllTopics } from '@/lib/graph'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return getAllTopics().map((topic) => ({
    slug: topic.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const topic = getTopicInfo(slug)
  if (!topic) return { title: 'Topic Not Found' }

  return buildPageMetadata({
    title: `${topic.name} Ecosystem — Tools, Guides & AI Assistants`,
    description: `${topic.description} Explore ${topic.resources.length} integrated utilities, debugging guides, templates, and AI assistants on CodeRespite.`,
    path: `/topic/${topic.slug}`,
    keywords: [topic.name.toLowerCase(), `${topic.name.toLowerCase()} tools`, `${topic.name.toLowerCase()} tutorials`],
    useRouteOgImage: true,
  })
}

export default async function TopicHubPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const topic = getTopicInfo(slug)

  if (!topic) {
    notFound()
  }

  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: `${topic.name} Ecosystem`,
          description: topic.description,
          path: `/topic/${topic.slug}`,
          items: topic.resources.map((r) => ({ name: r.title, href: r.href })),
        })}
      />

      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs
          items={[
            { name: 'Topics', href: '/topics' },
            { name: `${topic.name} Ecosystem`, href: `/topic/${topic.slug}` },
          ]}
        />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold uppercase tracking-wider font-mono">
          <Box className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Topic Cluster Hub ({topic.resources.length} Resources)</span>
        </div>
        <GradientHeading as="h1">{topic.name} Ecosystem</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          {topic.description} Access every connected utility, AI assistant, tutorial, debugging manual, and template below.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topic.resources.map((res) => {
          let Icon = FileCode
          if (res.type === 'Tool') Icon = CheckSquare
          if (res.type === 'Assistant') Icon = Play
          if (res.type === 'Template') Icon = Layers
          if (res.type === 'Collection') Icon = FolderHeart
          if (res.type === 'Hub') Icon = Compass

          return (
            <Card
              key={res.href}
              className="deferred-grid-item flex flex-col justify-between group h-full hover:border-violet-500/25"
            >
              <CardHeader className="space-y-3 pb-4">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-700 dark:text-violet-400 flex items-center justify-center">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase bg-secondary text-muted-foreground border border-border/40 tracking-wider">
                    {res.type}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {res.title}
                  </CardTitle>
                  {res.description && (
                    <CardDescription className="text-xs leading-relaxed">
                      {res.description}
                    </CardDescription>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Link href={res.href} className="block">
                  <Button variant="secondary" size="sm" className="w-full">
                    <span>Open {res.type}</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {topic.relatedTopics.length > 0 && (
        <section aria-labelledby="related-topics-heading" className="border-t border-border/40 pt-8 space-y-4">
          <h2 id="related-topics-heading" className="text-lg font-bold">
            Related Topic Ecosystems
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {topic.relatedTopics.map((relSlug) => {
              const rel = getTopicInfo(relSlug)
              if (!rel) return null
              return (
                <Link
                  key={rel.slug}
                  href={`/topic/${rel.slug}`}
                  className="px-3.5 py-2 rounded-lg border border-border/60 bg-card/60 hover:border-primary/40 hover:text-primary text-xs font-semibold transition-colors"
                >
                  {rel.name} ({rel.resources.length}) →
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
