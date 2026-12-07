import Link from 'next/link'
import { buildPageMetadata, siteConfig } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, buildOrganizationSchema } from '@/components/seo/JsonLd'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { TOOLS_REGISTRY } from '@/lib/data/tools-data'
import { AI_REGISTRY } from '@/lib/data/ai-data'
import { PROXIED_HUBS } from '@/lib/data/hubs-data'
import {
  ArrowRight,
  Cpu,
  Github,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'About CodeRespite — Architecture, Privacy & Mission',
  description:
    'Learn how CodeRespite builds privacy-first offline browser utilities, open developer guides, BYOK AI assistants, and engineering tools for faster daily shipping.',
  path: '/about',
  keywords: ['about coderespite', 'developer platform privacy', 'amit developer tools', 'destyastudio'],
})

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <JsonLd data={buildOrganizationSchema()} />

      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'About', href: '/about' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold">
          <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Built for Builders • Local-First Engineering</span>
        </div>
        <GradientHeading as="h1" className="text-3xl sm:text-4xl">
          About CodeRespite
        </GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          CodeRespite is an independent engineering cockpit created by{' '}
          <strong className="text-foreground">{siteConfig.author}</strong> to replace ad-clogged single-purpose sites with fast, transparent developer tools, technical guides, and AI-assisted workflows.
        </p>
      </header>

      <section aria-labelledby="principles-heading" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <h2 id="principles-heading" className="visually-hidden">
          Engineering Principles
        </h2>
        <Card>
          <CardHeader className="pb-2">
            <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mb-2" aria-hidden="true" />
            <CardTitle className="text-base font-bold">Client-Side Privacy First</CardTitle>
          </CardHeader>
          <CardContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Every core utility—from JWT decoding and HMAC verification to MD5/SHA hashing, Diff checks, and SVG/QR encoding—executes inside browser memory using Web Crypto and native APIs. Payloads never leave your machine.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <Sparkles className="h-5 w-5 text-violet-600 dark:text-violet-400 mb-2" aria-hidden="true" />
            <CardTitle className="text-base font-bold">Honest AI + BYOK</CardTitle>
          </CardHeader>
          <CardContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Our AI Workspace supports server-configured Groq Llama 3.3 inference, client-side Bring Your Own Key (BYOK) stored strictly in your browser&apos;s localStorage, and deterministic local heuristics with zero fake spinners.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-400 mb-2" aria-hidden="true" />
            <CardTitle className="text-base font-bold">Production-First Content</CardTitle>
          </CardHeader>
          <CardContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Learning articles and Debug Hub manuals are authored against real failure modes in React 19, Next.js App Router, strict TypeScript, PostgreSQL, Docker, and Core Web Vitals.
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="platform-scope-heading" className="rounded-2xl border border-border/60 bg-card/50 p-6 sm:p-8 space-y-4">
        <h2 id="platform-scope-heading" className="text-xl font-bold tracking-tight">
          Ecosystem Overview
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-xl bg-secondary/40">
            <div className="text-2xl font-extrabold text-primary">{TOOLS_REGISTRY.length}</div>
            <div className="text-xs text-muted-foreground mt-1">Offline Utilities</div>
          </div>
          <div className="p-4 rounded-xl bg-secondary/40">
            <div className="text-2xl font-extrabold text-primary">{AI_REGISTRY.length}</div>
            <div className="text-xs text-muted-foreground mt-1">AI Assistants</div>
          </div>
          <div className="p-4 rounded-xl bg-secondary/40">
            <div className="text-2xl font-extrabold text-primary">{PROXIED_HUBS.length}</div>
            <div className="text-xs text-muted-foreground mt-1">App Suites</div>
          </div>
          <div className="p-4 rounded-xl bg-secondary/40">
            <div className="text-2xl font-extrabold text-primary">80</div>
            <div className="text-xs text-muted-foreground mt-1">Open Projects</div>
          </div>
        </div>
      </section>

      <section aria-labelledby="connect-heading" className="space-y-4">
        <h2 id="connect-heading" className="text-xl font-bold tracking-tight">
          Maintainer, Source &amp; Editorial Corrections
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Spotted an edge case in a formatter, want to suggest a debugging manual, or exploring our Android &amp; iOS mobile companions? Reach out directly via GitHub or email.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="gap-2">
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub (@amit265)
            </Button>
          </a>
          <a href={`mailto:${siteConfig.email}`}>
            <Button variant="outline" size="sm" className="gap-2">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {siteConfig.email}
            </Button>
          </a>
          <Link href="/apps">
            <Button variant="secondary" size="sm" className="gap-2">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              Mobile Apps Lab
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </section>

      <RelatedResources
        topics={['nextjs', 'security', 'performance']}
        excludeHref="/about"
        title="Start Exploring CodeRespite"
      />
    </div>
  )
}
