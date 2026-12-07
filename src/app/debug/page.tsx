import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { ArrowRight, Bug, Clock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const metadata = buildPageMetadata({
  title: 'Debug Hub — Error Fixes & Root-Cause Manuals',
  description:
    'Step-by-step troubleshooting guides for React hydration mismatches, Next.js DynamicServerError, TypeScript strict errors, CORS headers, npm ERESOLVE, and EADDRINUSE.',
  path: '/debug',
  keywords: [
    'react hydration error fix',
    'nextjs dynamic server error',
    'cors policy block fix',
    'npm eresolve dependency fix',
  ],
})

export default async function DebugHubPage() {
  const guides = await getAllFilesFrontMatter('debug')

  const categoryCounts = new Map<string, number>()
  for (const doc of guides) {
    const cat = doc.category || 'Debugging'
    categoryCounts.set(cat, (categoryCounts.get(cat) ?? 0) + 1)
  }

  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: 'CodeRespite Engineering Debug Hub',
          description: 'Root-cause manuals and production fixes for common runtime and build errors.',
          path: '/debug',
          items: guides.map((g) => ({ name: g.title, href: `/debug/${g.slug}` })),
        })}
      />
      <header className="space-y-4">
        <Breadcrumbs items={[{ name: 'Debug Hub', href: '/debug' }]} />
        <div className="space-y-2 max-w-3xl">
          <span className="text-xs text-primary font-semibold tracking-widest uppercase">
            Pillar 04 • Troubleshooting Manuals
          </span>
          <GradientHeading as="h1" className="text-3xl sm:text-4xl">
            Engineering Debug Hub
          </GradientHeading>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Root-cause analysis, minimal reproductions, and copy-ready fixes for stubborn frontend, Node.js, Next.js, and TypeScript errors.
          </p>
        </div>

        <div className="pt-2">
          <Link href="/ai/bug-analyzer">
            <Button variant="secondary" size="sm" className="gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Diagnose a Stack Trace with AI Debugger
            </Button>
          </Link>
        </div>
      </header>

      <section aria-labelledby="debug-categories" className="flex flex-wrap gap-2">
        <h2 id="debug-categories" className="visually-hidden">
          Debug Manual Categories
        </h2>
        {Array.from(categoryCounts.entries()).map(([category, count]) => (
          <span
            key={category}
            className="text-xs px-3 py-1.5 rounded-full border border-border/60 bg-secondary/30 font-medium"
          >
            {category}: <strong>{count}</strong> {count === 1 ? 'Fix' : 'Fixes'}
          </span>
        ))}
      </section>

      <section aria-labelledby="guides-list" className="space-y-5">
        <h2 id="guides-list" className="text-xl font-bold tracking-tight flex items-center gap-2">
          <Bug className="h-5 w-5 text-red-500" aria-hidden="true" />
          All Debugging Guides ({guides.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/debug/${guide.slug}`}
              className="group deferred-grid-item"
            >
              <Card className="h-full border-border/60 hover:border-primary/40 transition-colors flex flex-col justify-between">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="text-red-500 uppercase tracking-wider">
                      {guide.category || 'Debugging'}
                    </span>
                    {guide.readingTimeMinutes && (
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {guide.readingTimeMinutes} min
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-base sm:text-lg group-hover:text-primary transition-colors pt-1">
                    {guide.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {guide.description || guide.summary}
                  </p>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-border/40 text-primary font-medium">
                    <span>View Root Cause & Fix</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <RelatedResources
        topics={['react', 'nextjs', 'typescript', 'nodejs', 'security']}
        excludeHref="/debug"
      />
    </div>
  )
}
