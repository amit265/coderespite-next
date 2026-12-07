import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { getAllTopics } from '@/lib/graph'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { ArrowRight, Layers } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Developer Topic Ecosystems — 14 Connected Stacks',
  description:
    'Browse 14 engineering topic hubs aggregating interactive utilities, AI assistants, learning guides, debugging manuals, and copy-ready templates.',
  path: '/topics',
  keywords: ['developer topics', 'react typescript ecosystem', 'nextjs resources', 'system design hub'],
})

export default function TopicsDirectoryPage() {
  const topics = getAllTopics()

  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: 'Developer Topic Ecosystems',
          description: '14 interconnected developer technology hubs across the CodeRespite knowledge graph.',
          path: '/topics',
          items: topics.map((t) => ({ name: `${t.name} Ecosystem`, href: `/topic/${t.slug}` })),
        })}
      />

      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Topic Ecosystems', href: '/topics' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{topics.length} Topic Cluster Hubs</span>
        </div>
        <GradientHeading as="h1">Topic Ecosystems</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Every topic hub unifies CodeRespite browser utilities, AI coding workflows, learning guides, debugging manuals, and templates under one domain graph.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <Link key={topic.slug} href={`/topic/${topic.slug}`} className="group block h-full">
            <Card className="deferred-grid-item h-full flex flex-col justify-between hover:border-primary/40">
              <CardHeader className="space-y-2 pb-3">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="font-mono text-primary">/{topic.slug}</span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                    {topic.resources.length} resources
                  </span>
                </div>
                <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors">
                  {topic.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {topic.description}
                </p>
                <div className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                  Explore {topic.name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
