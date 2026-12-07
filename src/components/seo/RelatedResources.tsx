import Link from 'next/link'
import { ArrowRight, Compass, Sparkles, Wrench, BookOpen, Layers, FolderHeart } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { getResourcesForTopics, type ResourceNode } from '@/lib/graph'

interface RelatedResourcesProps {
  topics: string[]
  explicitSlugs?: string[]
  excludeHref?: string
  title?: string
  subtitle?: string
}

function getBadgeIcon(type: ResourceNode['type']) {
  switch (type) {
    case 'Tool':
      return Wrench
    case 'Assistant':
      return Sparkles
    case 'Template':
      return Layers
    case 'Collection':
      return FolderHeart
    case 'Hub':
      return Compass
    default:
      return BookOpen
  }
}

export function RelatedResources({
  topics,
  explicitSlugs = [],
  excludeHref,
  title = 'Related Tools, Guides & Assistants',
  subtitle = 'Connected resources across the CodeRespite knowledge graph.',
}: RelatedResourcesProps) {
  const resources = getResourcesForTopics(topics, explicitSlugs, excludeHref, 6)
  if (resources.length === 0) return null

  return (
    <section aria-labelledby="related-resources-heading" className="border-t border-border/40 pt-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <h2 id="related-resources-heading" className="text-xl font-bold tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {topics.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {topics.slice(0, 3).map((topic) => (
              <Link
                key={topic}
                href={`/topic/${topic}`}
                className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-border/60 bg-secondary/40 hover:border-primary/40 hover:text-primary transition-colors"
              >
                #{topic}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((res) => {
          const Icon = getBadgeIcon(res.type)
          return (
            <Link key={res.href} href={res.href} className="group block h-full">
              <Card className="h-full p-4 flex flex-col justify-between hover:border-primary/40">
                <CardHeader className="p-0 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border/40">
                      <Icon className="h-3 w-3 text-primary" aria-hidden="true" />
                      {res.type}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                  <CardTitle className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {res.title}
                  </CardTitle>
                  {res.description && (
                    <CardDescription className="text-xs line-clamp-2 leading-relaxed">
                      {res.description}
                    </CardDescription>
                  )}
                </CardHeader>
              </Card>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
