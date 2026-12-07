import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo'
import { TEMPLATES_REGISTRY } from '@/lib/data/hubs-data'
import { Layout, ArrowRight } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Developer Templates & Boilerplates',
  description:
    'Copy-ready developer boilerplates and interactive generators: README.md, Docker Compose Node-Postgres-Redis, React TypeScript Starter, VS Code settings.json, and API Docs.',
  path: '/templates',
  keywords: ['developer templates', 'docker compose boilerplate', 'readme template', 'vscode settings'],
})

export default function TemplatesHubPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={buildCollectionSchema({
          title: 'Developer Templates & Boilerplates',
          description: 'Copy-ready configuration schemas, Markdown blueprints, and Docker stacks.',
          path: '/templates',
          items: TEMPLATES_REGISTRY.map((t) => ({ name: t.title, href: t.href })),
        })}
      />
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Templates', href: '/templates' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold">
          <Layout className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{TEMPLATES_REGISTRY.length} Developer Boilerplates</span>
        </div>
        <GradientHeading as="h1">Templates &amp; Boilerplates</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Production-ready configuration schemas, Markdown blueprints, and container stacks you can customize and copy directly into new repositories.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES_REGISTRY.map((tpl) => (
          <Card key={tpl.slug} className="flex flex-col justify-between group h-full">
            <CardHeader className="space-y-3 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase bg-secondary text-muted-foreground border border-border/40 tracking-wider">
                  {tpl.category}
                </span>
              </div>
              <div className="space-y-1.5">
                <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {tpl.title}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {tpl.description}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href={tpl.href} className="block">
                <Button variant="secondary" size="sm" className="w-full">
                  <span>Open Template</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <RelatedResources topics={['git', 'docker', 'react']} excludeHref="/templates" />
    </div>
  )
}
