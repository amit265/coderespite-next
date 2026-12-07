import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildSoftwareAppSchema } from '@/components/seo/JsonLd'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { buildPageMetadata } from '@/lib/seo'
import type { ProjectsData } from '@/lib/types'
import { Smartphone, Sparkles, Flame, ArrowRight } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Mobile Apps Lab — CodeRespite iOS & Android Apps',
  description:
    'Explore Android and iOS apps built by CodeRespite & DestyaStudio, including the CodeRespite coding quiz & Meowgrammer AI tutor app.',
  path: '/apps',
  keywords: ['coderespite android app', 'coding quiz mobile app', 'react native expo apps'],
})

export default function AppsPage() {
  const dataPath = path.join(process.cwd(), 'data', 'projects.json')
  const projectsData = JSON.parse(fs.readFileSync(dataPath, 'utf8')) as ProjectsData
  const mobileApps = projectsData.mobile || []

  const publishedApps = mobileApps.filter((app) => app.live !== null)
  const workshopApps = mobileApps.filter((app) => app.live === null)

  return (
    <div className="space-y-12">
      <JsonLd
        data={buildSoftwareAppSchema({
          name: 'CodeRespite Mobile — Coding Quiz & AI Tutor',
          description:
            'Practice HTML, CSS, JavaScript, React, and interview flashcards with daily study streaks and BYOK Groq Llama 3.3 roadmaps.',
          path: '/apps',
          category: 'MobileApplication',
        })}
      />
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Mobile Apps', href: '/apps' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
          <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>iOS &amp; Android Mobile Lab</span>
        </div>
        <GradientHeading as="h1">Mobile Lab</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Focused React Native &amp; Expo mobile apps designed to turn passive study into daily active-recall habits, party games, and practical utilities.
        </p>
      </header>

      <Card className="p-6 border-violet-500/25 bg-gradient-to-br from-card/40 to-violet-500/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Flagship App — CodeRespite Mobile</span>
            </div>
            <h2 className="text-xl font-bold">
              Spaced Repetition Flashcards + Meowgrammer AI Tutor
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Practice HTML, CSS, JavaScript, React, and tech interview concepts daily using Leitner Box flashcards, a GitHub-style study streak heatmap, and BYOK Groq Llama 3.3 AI study roadmaps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://play.google.com/store/apps/details?id=com.mindcraftlearning.coderespite"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm">
                <Flame className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                <span>Get on Google Play</span>
              </Button>
            </a>
            <Link href="/learn/quiz">
              <Button variant="outline" size="sm">
                <span>Try Web Quiz</span>
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {workshopApps.length > 0 && (
        <section aria-labelledby="workshop-heading" className="space-y-6">
          <div className="flex items-center gap-2">
            <h2 id="workshop-heading" className="font-semibold text-xl tracking-tight">
              Still Cooking
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-wider border border-amber-500/20">
              Active Builds
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workshopApps.map((app) => (
              <ProjectCard key={app.id} {...app} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="published-heading" className="space-y-6">
        <div className="flex items-center gap-2">
          <h2 id="published-heading" className="font-semibold text-xl tracking-tight">
            Published on App Stores
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20">
            {publishedApps.length} Apps Live
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedApps.map((app) => (
            <ProjectCard key={app.id} {...app} />
          ))}
        </div>
      </section>

      <RelatedResources topics={['react', 'ai-engineering']} excludeHref="/apps" />
    </div>
  )
}