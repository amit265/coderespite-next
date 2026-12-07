import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { ToolsCatalogClient } from '@/components/tools/ToolsCatalogClient'
import { buildPageMetadata } from '@/lib/seo'
import { TOOLS_REGISTRY } from '@/lib/data/tools-data'
import { PROXIED_HUBS } from '@/lib/data/hubs-data'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { ArrowRight } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Developer Utilities — 26 Offline Browser Tools',
  description:
    '26 fast, zero-latency browser developer utilities: JSON Formatter, JWT Decoder, Regex Tester, MD5/SHA-256 Hash Generator, Offline QR Code Maker, Diff Checker, and SEO Generators.',
  path: '/tools',
  keywords: ['developer utilities', 'json formatter', 'jwt decoder', 'regex tester', 'seo tools'],
})

export default function ToolsHubPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: 'Developer Utilities — 26 Offline Browser Tools',
          description:
            '26 zero-latency, privacy-first browser utilities executing locally with zero sign-up.',
          path: '/tools',
          items: TOOLS_REGISTRY.map((t) => ({ name: t.title, href: t.href })),
        })}
      />

      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Developer Utilities', href: '/tools' }]} />
        <GradientHeading as="h1">Developer Utilities</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          {TOOLS_REGISTRY.length} fast, zero-latency, privacy-first browser utilities. All parsing, encoding, hashing, QR generation, and image compression execute inside your local browser context.
        </p>
      </header>

      <ToolsCatalogClient />

      <section aria-labelledby="more-suites-heading" className="border-t border-border/40 pt-10 space-y-4">
        <h2 id="more-suites-heading" className="text-xl font-bold tracking-tight">
          More Dedicated Tool Suites
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROXIED_HUBS.slice(0, 3).map((suite) => (
            <Link key={suite.href} href={suite.href} className="group block">
              <Card className="p-4 h-full flex items-center justify-between gap-3 hover:border-primary/40">
                <div>
                  <div className="text-sm font-bold group-hover:text-primary transition-colors">
                    {suite.title}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{suite.description}</div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 group-hover:text-primary" aria-hidden="true" />
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <RelatedResources
        topics={['javascript', 'security', 'seo']}
        excludeHref="/tools"
        title="Explore Related Learning & AI Suites"
      />
    </div>
  )
}
