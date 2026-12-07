import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { Breadcrumbs, type BreadcrumbItem } from '@/components/seo/Breadcrumbs'
import { JsonLd, buildArticleSchema } from '@/components/seo/JsonLd'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { ReadingProgress } from '@/components/mdx/ReadingProgress'
import { TableOfContents } from '@/components/mdx/TableOfContents'
import { mdxComponents } from '@/components/mdx/MdxComponents'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { BookmarkButton, HistoryTracker } from '@/components/workspace/BookmarkAndHistory'
import { extractMdxHeadings } from '@/lib/mdx'
import type { MdxDocument } from '@/lib/types'
import { getTopicInfo } from '@/lib/graph'
import { Calendar, Clock, Tag } from 'lucide-react'

interface MdxArticleLayoutProps {
  doc: MdxDocument
  pillarLabel: string
  breadcrumbs: BreadcrumbItem[]
  path: string
  topics?: string[]
  includeArticleSchema?: boolean
  includeRelated?: boolean
}

export function MdxArticleLayout({
  doc,
  pillarLabel,
  breadcrumbs,
  path,
  topics = [],
  includeArticleSchema = true,
  includeRelated = true,
}: MdxArticleLayoutProps) {
  const { frontMatter, mdxSource } = doc
  const headings = extractMdxHeadings(mdxSource)
  const resolvedTopics =
    topics.length > 0
      ? topics
      : (frontMatter.topics ?? frontMatter.tags ?? []).map((t) => t.toLowerCase())
  const summaryText = frontMatter.description || frontMatter.summary || frontMatter.title

  return (
    <div className="space-y-10">
      <ReadingProgress />
      {includeArticleSchema && (
        <JsonLd
          data={buildArticleSchema({
            title: frontMatter.title,
            description: summaryText,
            path,
            datePublished: frontMatter.date,
            keywords: frontMatter.tags ?? [],
          })}
        />
      )}
      <HistoryTracker title={frontMatter.title} href={path} />

      <header className="space-y-4">
        <Breadcrumbs items={breadcrumbs} />

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-primary font-semibold tracking-widest uppercase">
                {pillarLabel}
              </span>
              {frontMatter.difficulty && (
                <span className="px-2 py-0.5 rounded-full border border-border bg-secondary/40 text-muted-foreground font-medium">
                  {frontMatter.difficulty}
                </span>
              )}
              {frontMatter.category && (
                <span className="px-2 py-0.5 rounded-full border border-primary/20 bg-primary/5 text-primary font-medium">
                  {frontMatter.category}
                </span>
              )}
            </div>

            <GradientHeading as="h1" className="text-3xl sm:text-4xl leading-tight">
              {frontMatter.title}
            </GradientHeading>

            {summaryText && summaryText !== frontMatter.title && (
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {summaryText}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {frontMatter.date}
              </span>
              {frontMatter.readingTimeMinutes && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {frontMatter.readingTimeMinutes} min read
                </span>
              )}
              {frontMatter.tags && frontMatter.tags.length > 0 && (
                <span className="inline-flex items-center gap-1.5 flex-wrap">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  {frontMatter.tags.map((tag) => {
                    const topicSlug = tag.toLowerCase()
                    const topicMatch = getTopicInfo(topicSlug)
                    return topicMatch ? (
                      <Link
                        key={tag}
                        href={`/topic/${topicMatch.slug}`}
                        className="px-2 py-0.5 rounded bg-secondary/60 hover:text-primary transition-colors"
                      >
                        #{tag}
                      </Link>
                    ) : (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-secondary/40 text-muted-foreground"
                      >
                        #{tag}
                      </span>
                    )
                  })}
                </span>
              )}
            </div>
          </div>

          <div className="shrink-0 pt-1">
            <BookmarkButton title={frontMatter.title} href={path} />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-9 prose prose-slate dark:prose-invert max-w-none prose-headings:tracking-tight prose-a:text-primary hover:prose-a:underline prose-code:text-primary prose-code:before:content-none prose-code:after:content-none">
          <MDXRemote source={mdxSource} components={mdxComponents} />
        </article>

        {headings.length > 0 && (
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            <TableOfContents headings={headings} />
          </aside>
        )}
      </div>

      {includeRelated && (
        <RelatedResources topics={resolvedTopics} excludeHref={path} />
      )}
    </div>
  )
}
