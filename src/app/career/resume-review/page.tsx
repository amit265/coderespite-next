import { buildPageMetadata } from '@/lib/seo'
import { ToolPageShell } from '@/components/workspace/ToolPageShell'
import { ResumeReviewClient } from '@/components/career/ResumeReviewClient'

export const metadata = buildPageMetadata({
  title: 'ATS Resume Analyzer & Keyword Scorer',
  description:
    'Free client-side ATS resume audit tool scoring job keyword alignment, action verb usage, quantified metrics, and section completeness.',
  path: '/career/resume-review',
  keywords: [
    'ats resume checker developer',
    'software engineer resume analyzer',
    'tech resume keyword score',
  ],
})

export default function ResumeReviewPage() {
  return (
    <ToolPageShell
      title="ATS Resume Analyzer"
      description="Benchmark your engineering resume against any job description right in your browser—checking keyword coverage, action verbs, and measurable engineering metrics."
      pillarLabel="Career • Resume Audit"
      breadcrumbs={[
        { name: 'Career Center', href: '/career' },
        { name: 'Resume Review', href: '/career/resume-review' },
      ]}
      path="/career/resume-review"
      topics={['system-design', 'react', 'typescript']}
      relatedSlugs={['/ai/resume-builder', '/ai/cover-letter', '/templates/github-profile']}
      faqs={[
        {
          question: 'What matters most to engineering recruiters and ATS filters?',
          answer:
            'Clear alignment with the target tech stack, concise Impact + Metric bullets, and single-column clean text extraction without heavy tables or graphics.',
        },
      ]}
    >
      <ResumeReviewClient />
    </ToolPageShell>
  )
}
