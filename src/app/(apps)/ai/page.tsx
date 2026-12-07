import Link from 'next/link'
import { Sparkles, ArrowRight } from 'lucide-react'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { AICatalogClient } from '@/components/ai/AICatalogClient'
import { Card } from '@/components/ui/Card'
import { buildPageMetadata } from '@/lib/seo'
import { AI_REGISTRY } from '@/lib/data/ai-data'
import { PROXIED_HUBS } from '@/lib/data/hubs-data'

export const metadata = buildPageMetadata({
  title: 'AI Workspace — 16 Specialized Coding & Career Assistants',
  description:
    'Free AI tools for software engineers: Code Explainer, Unit Test Generator, SQL Query Builder, Security Audit, Architecture Assistant, and ATS Resume Builder.',
  path: '/ai',
  keywords: ['ai developer workspace', 'ai code review', 'ai sql generator', 'groq byok'],
})

export default function AIHubPage() {
  const aiSuites = PROXIED_HUBS.filter((h) => h.category === 'AI & Career')

  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: 'AI Workspace — 16 Specialized Coding & Career Assistants',
          description:
            'Context-tuned engineering assistants for code explanations, OpenAPI docs, Jest/PyTest generation, and security audits.',
          path: '/ai',
          items: AI_REGISTRY.map((a) => ({ name: a.title, href: a.href })),
        })}
      />
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'AI Workspace', href: '/ai' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{AI_REGISTRY.length} Specialized AI Assistants (Groq Llama 3.3 + BYOK)</span>
        </div>
        <GradientHeading as="h1">AI Workspace</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Context-tuned engineering assistants for code explanations, OpenAPI docs, Jest/PyTest generation, OWASP security audits, and ATS resume tuning. Supports server inference or your own free Groq API key (stored locally in your browser).
        </p>
      </header>

      <AICatalogClient />

      <section aria-labelledby="ai-suites-heading" className="border-t border-border/40 pt-10 space-y-4">
        <h2 id="ai-suites-heading" className="text-xl font-bold tracking-tight">
          Full-Screen AI Suites
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiSuites.map((suite) => (
            <Link key={suite.href} href={suite.href} className="group block">
              <Card className="p-5 flex items-center justify-between gap-4 hover:border-primary/40">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    {suite.badge}
                  </span>
                  <h3 className="text-base font-bold mt-1 group-hover:text-primary transition-colors">
                    {suite.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{suite.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 group-hover:text-primary" aria-hidden="true" />
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <RelatedResources topics={['ai-engineering', 'security', 'typescript']} excludeHref="/ai" />
    </div>
  )
}
