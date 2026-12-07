import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { ArrowRight, BookOpen, Clock, Code2, Sparkles } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Learning Hub — Dev Guides, Sandbox & Quizzes',
  description:
    'In-depth software engineering guides covering React, Next.js App Router, TypeScript, Docker containers, PostgreSQL indexing, JWT auth, and Core Web Vitals.',
  path: '/learn',
  keywords: [
    'react nextjs tutorials',
    'typescript tsconfig guide',
    'docker fundamentals',
    'sql indexing tutorial',
  ],
})

export default async function LearnHubPage() {
  const articles = await getAllFilesFrontMatter('learn')

  const categoryCounts = new Map<string, number>()
  for (const doc of articles) {
    const cat = doc.category || 'Engineering'
    categoryCounts.set(cat, (categoryCounts.get(cat) ?? 0) + 1)
  }

  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: 'CodeRespite Engineering Learning Hub',
          description: 'Deep technical tutorials, interactive code sandbox, and developer quizzes.',
          path: '/learn',
          items: articles.map((a) => ({ name: a.title, href: `/learn/${a.slug}` })),
        })}
      />
      <header className="space-y-4">
        <Breadcrumbs items={[{ name: 'Learning Hub', href: '/learn' }]} />
        <div className="space-y-2 max-w-3xl">
          <span className="text-xs text-primary font-semibold tracking-widest uppercase">
            Pillar 03 • Engineering Guides
          </span>
          <GradientHeading as="h1" className="text-3xl sm:text-4xl">
            Developer Learning Hub
          </GradientHeading>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Production architecture deep dives, interactive sandboxes, and rapid knowledge quizzes built around real systems engineering.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/learn/playground">
            <Button size="sm" className="gap-1.5">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Open Code Playground
            </Button>
          </Link>
          <Link href="/learn/quiz">
            <Button variant="secondary" size="sm" className="gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Take Interactive Quiz
            </Button>
          </Link>
        </div>
      </header>

      <section aria-labelledby="categories-summary" className="flex flex-wrap gap-2">
        <h2 id="categories-summary" className="visually-hidden">
          Guide Categories Summary
        </h2>
        {Array.from(categoryCounts.entries()).map(([category, count]) => (
          <span
            key={category}
            className="text-xs px-3 py-1.5 rounded-full border border-border/60 bg-secondary/30 font-medium"
          >
            {category}: <strong>{count}</strong> {count === 1 ? 'Guide' : 'Guides'}
          </span>
        ))}
      </section>

      <section aria-labelledby="articles-heading" className="space-y-5">
        <h2 id="articles-heading" className="text-xl font-bold tracking-tight flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
          All Deep-Dive Guides ({articles.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/learn/${article.slug}`}
              className="group deferred-grid-item"
            >
              <Card className="h-full border-border/60 hover:border-primary/40 transition-colors flex flex-col justify-between">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="text-primary uppercase tracking-wider">
                      {article.category || 'Engineering'}
                    </span>
                    {article.readingTimeMinutes && (
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {article.readingTimeMinutes} min
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-base sm:text-lg group-hover:text-primary transition-colors pt-1">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {article.description || article.summary}
                  </p>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-border/40 text-muted-foreground">
                    <span>{article.difficulty || 'Intermediate'}</span>
                    <span className="text-primary font-medium inline-flex items-center gap-1">
                      Read Guide
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <RelatedResources
        topics={['react', 'nextjs', 'typescript', 'docker', 'security', 'performance']}
        excludeHref="/learn"
      />
    </div>
  )
}
