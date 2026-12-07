import { buildPageMetadata } from '@/lib/seo'
import { ToolPageShell } from '@/components/workspace/ToolPageShell'
import { InterviewPrepClient } from '@/components/career/InterviewPrepClient'

export const metadata = buildPageMetadata({
  title: 'Technical Interview Questions & Answer Frameworks',
  description:
    'Searchable engineering interview question bank covering React Server Components, Core Web Vitals, Node.js streams, database sharding, SQL indexing, and JWT security.',
  path: '/career/interview-prep',
  keywords: [
    'software engineer interview questions',
    'react nextjs interview prep',
    'system design interview answers',
  ],
})

export default function InterviewPrepPage() {
  return (
    <ToolPageShell
      title="Technical Interview Prep Bank"
      description="High-signal engineering questions across Frontend, React & Next.js, Backend, Distributed Systems, and Security with structured senior answer checklists."
      pillarLabel="Career • Interview Prep"
      breadcrumbs={[
        { name: 'Career Center', href: '/career' },
        { name: 'Interview Prep', href: '/career/interview-prep' },
      ]}
      path="/career/interview-prep"
      topics={['react', 'system-design', 'security', 'nodejs']}
      relatedSlugs={['/ai/interview-simulator', '/interview-coach-ai', '/career/roadmaps']}
      faqs={[
        {
          question: 'How should senior engineers structure system design interview answers?',
          answer:
            'Clarify functional scale targets first, sketch core data flow and APIs, justify storage and caching choices, and explicitly discuss failure modes and trade-offs.',
        },
      ]}
      privacyBadge="Curated engineering interview bank"
      appCategory="EducationalApplication"
    >
      <InterviewPrepClient />
    </ToolPageShell>
  )
}
