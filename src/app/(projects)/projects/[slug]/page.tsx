import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ExternalLink, Github, Apple, ArrowLeft } from 'lucide-react'
import { getAllProjects, getProjectBySlug } from '@/lib/search-index'
import { buildPageMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildSoftwareAppSchema } from '@/components/seo/JsonLd'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { GradientHeading } from '@/components/ui/GradientHeading'

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.path,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: 'Project Not Found' }

  return buildPageMetadata({
    title: `${project.title} — ${project.category.toUpperCase()} Project & Source`,
    description: `${project.description} View live demo, GitHub source code, and related developer tools on CodeRespite.`,
    path: `/projects/${project.path}`,
    keywords: [project.title.toLowerCase(), project.category, 'source code', 'live demo'],
    useRouteOgImage: true,
  })
}

function mapCategoryToTopics(category: string): string[] {
  switch (category) {
    case 'mobile':
      return ['react', 'typescript', 'ai-engineering']
    case 'react':
      return ['react', 'javascript', 'css']
    case 'next':
      return ['nextjs', 'react', 'typescript']
    case 'responsive':
      return ['css', 'performance']
    default:
      return ['javascript', 'css']
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const safeLive = project.live || ''
  const isMobile = Boolean(project.appleStore) || safeLive.includes('play.google.com')
  const categoryLabel =
    project.category === 'mobile'
      ? 'React Native Mobile'
      : project.category === 'next'
      ? 'Next.js'
      : project.category.toUpperCase()

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildSoftwareAppSchema({
          name: project.title,
          description: project.description,
          path: `/projects/${project.path}`,
          category: isMobile ? 'MobileApplication' : 'WebApplication',
        })}
      />

      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Projects', href: '/projects' },
            { name: project.title, href: `/projects/${project.path}` },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
            {categoryLabel}
          </span>
        </div>

        <GradientHeading as="h1" className="text-3xl sm:text-4xl">
          {project.title}
        </GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base max-w-3xl leading-relaxed">
          {project.description}
        </p>
      </header>

      <Card className="overflow-hidden border-border/60">
        <div className="aspect-video relative bg-muted max-h-[520px] w-full">
          <Image
            src={`/projects/${project.image}.png`}
            alt={`${project.title} screenshot`}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>
        <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/40 bg-card/60">
          <div className="flex flex-wrap gap-3">
            {safeLive && (
              <a href={safeLive} target="_blank" rel="noopener noreferrer">
                <Button size="sm">
                  <ExternalLink className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isMobile ? 'View on Google Play' : 'Open Live Demo'}</span>
                </Button>
              </a>
            )}
            {project.appleStore && (
              <a href={project.appleStore} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="sm">
                  <Apple className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  <span>App Store</span>
                </Button>
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  <Github className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect GitHub Source</span>
                </Button>
              </a>
            )}
          </div>

          <Link
            href="/projects"
            className="text-xs font-medium text-muted-foreground hover:text-primary inline-flex items-center gap-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to all 80 projects</span>
          </Link>
        </div>
      </Card>

      <section aria-labelledby="project-architecture-heading" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 space-y-3 border-border/60">
          <h2 id="project-architecture-heading" className="text-lg font-bold tracking-tight">
            Engineering &amp; Architecture Summary
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <strong>{project.title}</strong> is part of the CodeRespite{' '}
            <strong>{categoryLabel}</strong> open engineering catalog. It demonstrates real-world state transitions, responsive viewport composition, accessible interactive controls, and maintainable component structure.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <li>Category Focus: {categoryLabel} interactive application workflow</li>
            <li>Public Demo Status: {safeLive ? 'Deployed and live for immediate browser testing' : 'Source available on GitHub'}</li>
            <li>Open Source Verification: Inspect commit structure, dependencies, and layout implementation directly on GitHub</li>
          </ul>
        </Card>

        <Card className="p-6 space-y-3 border-border/60">
          <h2 className="text-lg font-bold tracking-tight">
            Explore Source &amp; Build Locally
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Review the repository implementation, adapt UI tokens, or extend features locally using standard Git tooling:
          </p>
          <pre className="p-3 rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed">
            <code>{`git clone ${project.github || 'https://github.com/amit265'}\ncd ${project.path}\n# Inspect index.html or package.json scripts`}</code>
          </pre>
        </Card>
      </section>

      <RelatedResources
        topics={mapCategoryToTopics(project.category)}
        excludeHref={`/projects/${project.path}`}
      />
    </div>
  )
}
