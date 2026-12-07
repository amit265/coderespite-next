import fs from 'fs'
import path from 'path'
import { ProjectList } from '@/components/projects/ProjectList'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd, buildCollectionSchema } from '@/components/seo/JsonLd'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { buildPageMetadata } from '@/lib/seo'
import type { ProjectsData } from '@/lib/types'

export const metadata = buildPageMetadata({
  title: 'Projects Showcase — 80 Web, React, Next.js & Mobile Builds',
  description:
    'Browse 80 open-source web, React, Next.js, JavaScript, responsive CSS, and React Native mobile projects with live demos and GitHub source repositories.',
  path: '/projects',
  keywords: ['javascript projects', 'react projects', 'nextjs projects', 'open source portfolio'],
})

export default function ProjectsPage() {
  const dataPath = path.join(process.cwd(), 'data', 'projects.json')
  const projectsData = JSON.parse(fs.readFileSync(dataPath, 'utf8')) as ProjectsData
  const allItems = Object.values(projectsData)
    .flat()
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({ name: p.title, href: `/projects/${p.path}` }))

  return (
    <div className="flex flex-col gap-10">
      <JsonLd
        data={buildCollectionSchema({
          title: 'Projects Showcase — 80 Open Engineering Builds',
          description: 'Interactive web, React, Next.js, and React Native open-source portfolio builds.',
          path: '/projects',
          items: allItems,
        })}
      />
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Projects', href: '/projects' }]} />
        <GradientHeading as="h1">Projects Archive</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          From &apos;Hello World&apos; to published mobile apps — 80 interactive builds across React Native, Next.js, React, vanilla JavaScript, and responsive web design with live demos and source links.
        </p>
      </header>

      <ProjectList projectsData={projectsData} />
    </div>
  )
}
