import { Suspense, type ReactNode } from 'react'
import { Breadcrumbs, type BreadcrumbItem } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import {
  JsonLd,
  buildFaqSchema,
  buildHowToSchema,
  buildSoftwareAppSchema,
} from '@/components/seo/JsonLd'
import { GradientHeading } from '@/components/ui/GradientHeading'
import {
  BookmarkButton,
  HistoryTracker,
} from '@/components/workspace/BookmarkAndHistory'
import { FAQAccordion } from '@/components/workspace/FAQAccordion'
import type { FAQItem, ToolExample } from '@/lib/types'
import { ShieldCheck } from 'lucide-react'

interface ToolPageShellProps {
  title: string
  description: string
  pillarLabel: string
  breadcrumbs: BreadcrumbItem[]
  path: string
  topics: string[]
  relatedSlugs?: string[]
  seoIntro?: string
  howToUse?: string[]
  examples?: ToolExample[]
  faqs?: FAQItem[]
  privacyBadge?: string
  appCategory?: string
  children: ReactNode
}

export function ToolPageShell({
  title,
  description,
  pillarLabel,
  breadcrumbs,
  path,
  topics,
  relatedSlugs = [],
  seoIntro,
  howToUse = [],
  examples = [],
  faqs = [],
  privacyBadge = 'Runs 100% locally in your browser',
  appCategory = 'DeveloperApplication',
  children,
}: ToolPageShellProps) {
  const faqSchema = buildFaqSchema(faqs)
  const howToSchema = buildHowToSchema({
    name: title,
    description,
    steps: howToUse,
  })

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildSoftwareAppSchema({
          name: title,
          description,
          path,
          category: appCategory,
        })}
      />
      {howToSchema && <JsonLd data={howToSchema} />}
      {faqSchema && <JsonLd data={faqSchema} />}
      <HistoryTracker title={title} href={path} />

      <header className="space-y-4">
        <Breadcrumbs items={breadcrumbs} />

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs text-primary font-semibold tracking-widest uppercase">
                {pillarLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-500">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                {privacyBadge}
              </span>
            </div>
            <GradientHeading as="h1" className="text-3xl sm:text-4xl">
              {title}
            </GradientHeading>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {description}
            </p>
          </div>

          <div className="shrink-0 pt-1">
            <BookmarkButton title={title} href={path} />
          </div>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="h-80 rounded-xl border border-border/40 bg-secondary/20 animate-pulse" />
        }
      >
        {children}
      </Suspense>

      {(seoIntro || howToUse.length > 0 || examples.length > 0) && (
        <section
          aria-labelledby="guide-heading"
          className="border-t border-border/40 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {seoIntro && (
            <div className="lg:col-span-7 space-y-3">
              <h2 id="guide-heading" className="text-xl font-bold tracking-tight">
                About {title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {seoIntro}
              </p>

              {examples.length > 0 && (
                <div className="pt-4 space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
                    Examples
                  </h3>
                  <div className="space-y-3">
                    {examples.map((ex) => (
                      <div
                        key={ex.title}
                        className="rounded-lg border border-border/60 bg-card/50 p-4 space-y-2"
                      >
                        <div className="text-xs font-semibold text-foreground">
                          {ex.title}
                        </div>
                        <pre className="font-mono text-xs text-primary bg-secondary/40 p-2.5 rounded overflow-x-auto">
                          <code>{ex.input}</code>
                        </pre>
                        {ex.output && (
                          <pre className="font-mono text-xs text-emerald-700 dark:text-emerald-400 bg-secondary/40 p-2.5 rounded overflow-x-auto">
                            <code>{ex.output}</code>
                          </pre>
                        )}
                        {ex.note && (
                          <p className="text-xs text-muted-foreground">{ex.note}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {howToUse.length > 0 && (
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-xl font-bold tracking-tight">How to Use</h2>
              <ol className="space-y-2.5 text-sm text-muted-foreground list-decimal pl-5 leading-relaxed">
                {howToUse.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      {faqs.length > 0 && <FAQAccordion faqs={faqs} />}

      <RelatedResources
        topics={topics}
        explicitSlugs={relatedSlugs}
        excludeHref={path}
      />
    </div>
  )
}
