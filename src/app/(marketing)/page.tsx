import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { HeroSearchButton } from '@/components/workspace/HeroSearchButton'
import { JsonLd, buildOrganizationSchema, buildWebsiteSchema } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo'
import { TOOLS_REGISTRY } from '@/lib/data/tools-data'
import { AI_REGISTRY } from '@/lib/data/ai-data'
import { PROXIED_HUBS, COLLECTIONS_REGISTRY } from '@/lib/data/hubs-data'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import { getAllTopics } from '@/lib/graph'
import {
  Sparkles,
  Wrench,
  BookOpen,
  Bug,
  ArrowRight,
  Cpu,
  Zap,
  Layers,
  Smartphone,
  FolderHeart,
} from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'CodeRespite — Offline Dev Tools, AI Assistants & Guides',
  description:
    'Free offline browser developer tools (JSON, JWT, Regex, QR, MD5), 16 AI coding assistants, PDF & Converter suites, structured learning guides, and debugging manuals.',
  path: '/',
  absoluteTitle: true,
  keywords: [
    'online developer tools',
    'json formatter',
    'jwt decoder',
    'ai coding tools',
    'pdf toolkit',
    'coding interview prep',
  ],
})

const QUICK_LAUNCH_LINKS = [
  { label: 'JSON Formatter', href: '/tools/json-formatter' },
  { label: 'JWT Decoder', href: '/tools/jwt-decoder' },
  { label: 'Regex Tester', href: '/tools/regex-tester' },
  { label: 'Diff Checker', href: '/tools/diff-checker' },
  { label: 'Merge PDF', href: '/pdftoolkit/tools/merge-pdf' },
  { label: 'Unit Converter', href: '/converter-hub' },
  { label: 'Compound Interest', href: '/finance-calculator-hub/calculators/compound-interest' },
  { label: 'AI Code Explainer', href: '/ai/code-explainer' },
]

export default async function HomePage() {
  const [learnDocs, debugDocs] = await Promise.all([
    getAllFilesFrontMatter('learn'),
    getAllFilesFrontMatter('debug'),
  ])

  const topics = getAllTopics()
  const featuredTools = TOOLS_REGISTRY.slice(0, 6)

  const hubs = [
    {
      title: 'AI Workspace',
      description:
        'Supercharge engineering cycles with 16 specialized AI assistants for code review, SQL queries, unit tests, and security audits.',
      href: '/ai',
      icon: Sparkles,
      color: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
      tag: 'AI Tools',
      stats: `${AI_REGISTRY.length} Assistants`,
    },
    {
      title: 'Developer Utilities',
      description:
        'Zero-latency, privacy-first browser tools: format JSON, decode & verify JWTs, test regex, generate QR SVGs, and compress images.',
      href: '/tools',
      icon: Wrench,
      color: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
      tag: 'Utilities',
      stats: `${TOOLS_REGISTRY.length} Tools`,
    },
    {
      title: 'Learning Hub',
      description:
        'Structured technical guides, interactive HTML/CSS/JS playground, and active-recall developer quizzes.',
      href: '/learn',
      icon: BookOpen,
      color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      tag: 'Guides',
      stats: `${learnDocs.length} Deep Guides`,
    },
    {
      title: 'Debug Hub',
      description:
        'Verified root causes, symptoms, and copy-ready fixes for hydration mismatches, CORS blocks, NPM conflicts, and runtime errors.',
      href: '/debug',
      icon: Bug,
      color: 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20',
      tag: 'Troubleshoot',
      stats: `${debugDocs.length} Manuals`,
    },
  ]

  return (
    <div className="space-y-16">
      <JsonLd data={buildWebsiteSchema()} />
      <JsonLd data={buildOrganizationSchema()} />

      {/* Hero Section (SSR-rendered immediately for strong LCP) */}
      <section className="text-center space-y-6 max-w-3xl mx-auto py-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold tracking-wide">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>CodeRespite Developer Ecosystem</span>
        </div>

        <GradientHeading
          as="h1"
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight"
        >
          Learn. Build. Debug.
        </GradientHeading>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
          The developer&apos;s high-speed cockpit: {TOOLS_REGISTRY.length} offline browser utilities, {AI_REGISTRY.length} AI coding assistants, {PROXIED_HUBS.length} specialized productivity suites, and structured engineering manuals.
        </p>

        <div className="pt-2 max-w-xl mx-auto space-y-4">
          <HeroSearchButton />
          <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Popular quick launch utilities">
            {QUICK_LAUNCH_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs px-2.5 py-1 rounded-full border border-border/60 bg-secondary/40 hover:border-primary/40 hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Core Ecosystem Pillars */}
      <section aria-labelledby="pillars-heading" className="space-y-6">
        <div className="flex flex-col space-y-1.5">
          <h2 id="pillars-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            Core Engineering Pillars
          </h2>
          <p className="text-sm text-muted-foreground">
            Four interconnected workspaces designed to accelerate daily software delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hubs.map((hub) => {
            const Icon = hub.icon
            return (
              <Card key={hub.title} className="flex flex-col justify-between group">
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`p-2.5 rounded-lg border ${hub.color} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary font-semibold uppercase tracking-wider text-muted-foreground">
                        {hub.tag}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold uppercase tracking-wider">
                        {hub.stats}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                      {hub.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {hub.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link href={hub.href} className="block w-full">
                    <Button
                      variant="secondary"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    >
                      <span>Enter {hub.title}</span>
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Specialized Web App Suites (Surfaces the 5 proxied apps) */}
      <section aria-labelledby="suites-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1.5">
            <h2 id="suites-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              Specialized Productivity &amp; AI Suites
            </h2>
            <p className="text-sm text-muted-foreground">
              Dedicated multi-tool suites integrated directly under CodeRespite.
            </p>
          </div>
          <Link
            href="/collections/productivity-pack"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>Explore Productivity Pack</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROXIED_HUBS.map((suite) => (
            <Card key={suite.href} className="h-full p-5 flex flex-col justify-between gap-4 hover:border-primary/40">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {suite.badge}
                  </span>
                  <Link
                    href={suite.href}
                    aria-label={`Open ${suite.title}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <Link href={suite.href} className="block group">
                  <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {suite.title}
                  </h3>
                </Link>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {suite.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/40">
                {suite.subLinks.slice(0, 4).map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="text-[11px] px-2 py-0.5 rounded bg-secondary/60 hover:bg-primary/10 hover:text-primary transition-colors font-medium"
                  >
                    {sub.title}
                  </Link>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Popular Developer Utilities */}
      <section aria-labelledby="popular-tools-heading" className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 id="popular-tools-heading" className="text-2xl font-bold tracking-tight">
              Most-Used Browser Utilities
            </h2>
            <p className="text-sm text-muted-foreground">
              Instant, offline-capable tools with shareable URLs and zero server roundtrips.
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>View all {TOOLS_REGISTRY.length} tools</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredTools.map((tool) => (
            <Link key={tool.slug} href={tool.href} className="group block h-full">
              <Card className="h-full p-4 flex flex-col justify-between hover:border-primary/40">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-primary">
                    {tool.category}
                  </span>
                  <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Topic Clusters & Collections */}
      <section aria-labelledby="topics-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-violet-500" aria-hidden="true" />
            <h2 id="topics-heading" className="text-xl font-bold tracking-tight">
              Explore Topic Ecosystems ({topics.length})
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Every technology hub aggregates related utilities, AI prompts, debugging guides, and templates.
          </p>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <Link
                key={topic.slug}
                href={`/topic/${topic.slug}`}
                className="px-3 py-1.5 rounded-lg border border-border/60 bg-card/60 hover:border-primary/40 hover:text-primary text-xs font-medium transition-colors"
              >
                {topic.name} ({topic.resources.length})
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FolderHeart className="h-5 w-5 text-emerald-500" aria-hidden="true" />
              <h2 className="text-xl font-bold tracking-tight">Curated Packs</h2>
            </div>
            <Link href="/collections" className="text-xs text-primary hover:underline">
              All {COLLECTIONS_REGISTRY.length} packs →
            </Link>
          </div>
          <div className="space-y-2.5">
            {COLLECTIONS_REGISTRY.slice(0, 4).map((pack) => (
              <Link
                key={pack.slug}
                href={`/collections/${pack.slug}`}
                className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-card/50 hover:border-primary/40 transition-colors group"
              >
                <div>
                  <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {pack.title}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {pack.items.length} curated resources
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Performance & Mobile App Cross-Promo */}
      <section aria-labelledby="cockpit-highlight-heading">
        <Card className="border-violet-500/20 bg-gradient-to-br from-card/30 to-violet-500/5 hover:border-violet-500/30">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="p-8 space-y-5 lg:col-span-3 flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5 text-xs text-primary font-bold uppercase tracking-wider">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Zero-Latency Architecture &amp; Mobile Companion</span>
              </div>
              <h2 id="cockpit-highlight-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Built for speed in the browser. Ready on mobile too.
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Utilities run directly in client memory with zero server roundtrips for your payloads. Looking for daily active-recall quizzes, spaced repetition flashcards, and the Meowgrammer AI tutor on Android &amp; iOS?
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/tools/json-formatter">
                  <Button variant="outline" size="sm">
                    <Zap className="mr-2 h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                    <span>Open JSON Formatter</span>
                  </Button>
                </Link>
                <Link href="/apps">
                  <Button variant="secondary" size="sm">
                    <Smartphone className="mr-2 h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>Explore Mobile Apps</span>
                  </Button>
                </Link>
              </div>
            </div>

            <div className="p-6 bg-slate-950 border-t lg:border-t-0 lg:border-l border-border/40 font-mono text-xs text-slate-300 space-y-4 lg:col-span-2 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-border/20 pb-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <div className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[10px] text-muted-foreground/60">respite-shell</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-violet-400">~</span>
                  <span className="text-white font-semibold">coderespite status</span>
                </div>
                <div className="text-emerald-400">✔ {TOOLS_REGISTRY.length} local browser utilities</div>
                <div className="text-emerald-400">✔ {AI_REGISTRY.length} AI workspace assistants</div>
                <div className="text-emerald-400">✔ {PROXIED_HUBS.length} integrated app suites</div>
                <div className="text-emerald-400">✔ {topics.length} knowledge graph hubs</div>
              </div>
              <div className="border-t border-border/20 pt-3 text-[10px] text-muted-foreground/50 flex items-center justify-between">
                <span>Schema: JSON-LD Active</span>
                <span>Execution: Client + Edge</span>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}