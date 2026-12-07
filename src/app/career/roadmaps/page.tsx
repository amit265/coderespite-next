import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { BookmarkButton, HistoryTracker } from '@/components/workspace/BookmarkAndHistory'
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Developer Career Roadmaps — Frontend, Systems & AI Engineering',
  description:
    'Step-by-step engineering progression tracks linking directly to CodeRespite guides, templates, and interactive tools.',
  path: '/career/roadmaps',
  keywords: [
    'frontend engineer roadmap',
    'backend systems design roadmap',
    'ai engineer learning path',
  ],
})

interface RoadmapTrack {
  badge: string
  title: string
  steps: {
    step: string
    desc: string
    href: string
    linkLabel: string
  }[]
}

const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    badge: 'Track 01 • Frontend & Next.js',
    title: 'Modern React & Next.js Architecture',
    steps: [
      {
        step: '1. Semantic HTML, Accessible UI & Modern CSS',
        desc: 'Master landmark semantics, native dialog modals, keyboard navigation, and dark/light color schemes.',
        href: '/topic/css',
        linkLabel: 'Explore CSS Hub',
      },
      {
        step: '2. Strict TypeScript & Component State',
        desc: 'Eliminate runtime bugs with strict compiler flags, discriminated unions, and clean state boundaries.',
        href: '/learn/typescript/tsconfig-guide',
        linkLabel: 'Read TypeScript Guide',
      },
      {
        step: '3. Next.js App Router & Core Web Vitals',
        desc: 'Ship Server Components, structured JSON-LD metadata, and sub-second LCP performance.',
        href: '/topic/nextjs',
        linkLabel: 'Open Next.js Hub',
      },
      {
        step: '4. Unit & Accessibility Verification',
        desc: 'Generate Vitest/Playwright specs and audit markup before merging to main.',
        href: '/ai/unit-test',
        linkLabel: 'Open Unit Test AI',
      },
    ],
  },
  {
    badge: 'Track 02 • Backend & Distributed Systems',
    title: 'Production APIs, Storage & Containers',
    steps: [
      {
        step: '1. Authentication & Token Hygiene',
        desc: 'Inspect claims cleanly and enforce strict JWT signing, HTTPS cookies, and CORS headers.',
        href: '/tools/jwt-decoder',
        linkLabel: 'Launch JWT Decoder',
      },
      {
        step: '2. PostgreSQL Queries, Indexing & Normalization',
        desc: 'Model normalized schemas, format complex joins, and prevent N+1 query bottlenecks.',
        href: '/ai/sql-generator',
        linkLabel: 'Launch SQL AI',
      },
      {
        step: '3. Containers & Reproducible Environments',
        desc: 'Orchestrate multi-service Node.js, Postgres, and Redis stacks cleanly with healthchecks.',
        href: '/templates/docker-compose',
        linkLabel: 'Copy Docker Stack',
      },
      {
        step: '4. Caching, Queues & Horizontal Scaling',
        desc: 'Design rate limiters, circuit breakers, and read-replica topologies for peak traffic.',
        href: '/learn/systems/scaling',
        linkLabel: 'Read Scaling Guide',
      },
    ],
  },
  {
    badge: 'Track 03 • AI Engineering',
    title: 'Production LLM Apps & Tooling',
    steps: [
      {
        step: '1. Deterministic Prompt & Schema Design',
        desc: 'Enforce strict output structures, few-shot rubrics, and edge-case constraints.',
        href: '/ai/prompt-optimizer',
        linkLabel: 'Open Prompt Optimizer',
      },
      {
        step: '2. Code & Security Guardrails',
        desc: 'Validate untrusted outputs, rate limit API routes, and inspect payloads for leaks.',
        href: '/ai/security-review',
        linkLabel: 'Open Security Review AI',
      },
    ],
  },
]

export default function RoadmapsPage() {
  return (
    <div className="space-y-10">
      <HistoryTracker title="Developer Career Roadmaps" href="/career/roadmaps" />

      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Career Center', href: '/career' },
            { name: 'Roadmaps', href: '/career/roadmaps' },
          ]}
        />
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="text-xs text-primary font-semibold tracking-widest uppercase">
              Career • Learning Paths
            </span>
            <GradientHeading as="h1" className="text-3xl sm:text-4xl">
              Engineering Growth Roadmaps
            </GradientHeading>
            <p className="text-muted-foreground text-sm sm:text-base">
              Actionable skill progressions linking straight to CodeRespite guides, templates, and practical tools.
            </p>
          </div>
          <BookmarkButton title="Developer Career Roadmaps" href="/career/roadmaps" />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ROADMAP_TRACKS.map((track) => (
          <Card key={track.title} className="border-border/60">
            <CardHeader className="pb-3 border-b border-border/40">
              <div className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                {track.badge}
              </div>
              <CardTitle className="text-xl font-bold pt-1">{track.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-5">
              {track.steps.map((s) => (
                <div key={s.step} className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-500 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h2 className="text-sm font-semibold text-foreground">{s.step}</h2>
                    <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                    <Link
                      href={s.href}
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline pt-0.5"
                    >
                      {s.linkLabel}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <RelatedResources
        topics={['react', 'nextjs', 'system-design', 'docker']}
        explicitSlugs={['/career/interview-prep', '/career/resume-review', '/learn/quiz']}
        excludeHref="/career/roadmaps"
      />
    </div>
  )
}
