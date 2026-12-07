import { buildPageMetadata } from '@/lib/seo'
import { ToolPageShell } from '@/components/workspace/ToolPageShell'
import { QuizClient } from '@/components/learn/QuizClient'

export const metadata = buildPageMetadata({
  title: 'Interactive Developer Quiz — React, TypeScript, Systems & Security',
  description:
    'Test your software engineering fundamentals across React Server Components, strict TypeScript, distributed systems, SQL indexing, and JWT security.',
  path: '/learn/quiz',
  keywords: [
    'react typescript quiz',
    'system design quiz',
    'developer fundamentals test',
  ],
})

export default function QuizPage() {
  return (
    <ToolPageShell
      title="Interactive Engineering Quiz"
      description="Challenge yourself on React 19, TypeScript type safety, distributed systems, PostgreSQL B-Trees, and web security."
      pillarLabel="Learn • Knowledge Check"
      breadcrumbs={[
        { name: 'Learning Hub', href: '/learn' },
        { name: 'Engineering Quiz', href: '/learn/quiz' },
      ]}
      path="/learn/quiz"
      topics={['react', 'typescript', 'system-design', 'security']}
      relatedSlugs={['/career/interview-prep', '/learn/playground', '/apps']}
      faqs={[
        {
          question: 'Where are my quiz scores saved?',
          answer:
            'Your personal best percentage is saved locally inside browser localStorage with zero account sign-up required.',
        },
      ]}
      appCategory="EducationalApplication"
    >
      <QuizClient />
    </ToolPageShell>
  )
}
