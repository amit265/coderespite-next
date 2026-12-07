import { buildPageMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { BookmarkButton, HistoryTracker } from '@/components/workspace/BookmarkAndHistory'
import { SalaryGuidesClient } from '@/components/career/SalaryGuidesClient'

export const metadata = buildPageMetadata({
  title: 'Software Engineering Salary Guides (2026 Compensation Benchmarks)',
  description:
    'Explore software engineering salary benchmarks across Frontend, Full-Stack, Distributed Systems, DevOps, and Applied AI roles across US Remote, India, and Europe.',
  path: '/career/salary-guides',
  keywords: [
    'software engineer salary benchmarks',
    'nextjs developer salary',
    'ai engineer compensation guide',
  ],
})

export default function SalaryGuidesPage() {
  return (
    <div className="space-y-10">
      <HistoryTracker title="Engineering Salary Guides" href="/career/salary-guides" />

      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Career Center', href: '/career' },
            { name: 'Salary Guides', href: '/career/salary-guides' },
          ]}
        />
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="text-xs text-primary font-semibold tracking-widest uppercase">
              Career • Compensation
            </span>
            <GradientHeading as="h1" className="text-3xl sm:text-4xl">
              Software Engineering Salary Guides
            </GradientHeading>
            <p className="text-muted-foreground text-sm sm:text-base">
              Benchmark total base compensation ranges across major engineering specializations and hiring markets.
            </p>
          </div>
          <BookmarkButton title="Engineering Salary Guides" href="/career/salary-guides" />
        </div>
      </header>

      <SalaryGuidesClient />

      <RelatedResources
        topics={['system-design', 'react', 'ai-engineering']}
        explicitSlugs={['/finance-calculator-hub', '/career/interview-prep', '/career/roadmaps']}
        excludeHref="/career/salary-guides"
      />
    </div>
  )
}
