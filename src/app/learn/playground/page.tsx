import { buildPageMetadata } from '@/lib/seo'
import { ToolPageShell } from '@/components/workspace/ToolPageShell'
import { PlaygroundClient } from '@/components/learn/PlaygroundClient'

export const metadata = buildPageMetadata({
  title: 'Live HTML, CSS & JavaScript Sandbox Playground',
  description:
    'Write and test HTML, CSS, and vanilla JavaScript live inside a secure isolated iframe sandbox directly in your browser.',
  path: '/learn/playground',
  keywords: [
    'html css js playground online',
    'frontend sandbox editor',
    'browser code playground',
  ],
})

export default function PlaygroundPage() {
  return (
    <ToolPageShell
      title="Frontend Code Playground"
      description="Prototype interactive HTML, CSS grid/container queries, and vanilla JavaScript live inside an origin-isolated sandbox."
      pillarLabel="Learn • Interactive Sandbox"
      breadcrumbs={[
        { name: 'Learning Hub', href: '/learn' },
        { name: 'Playground', href: '/learn/playground' },
      ]}
      path="/learn/playground"
      topics={['css', 'javascript', 'react']}
      relatedSlugs={['/tools/html-preview', '/tools/markdown-preview', '/learn/quiz']}
      faqs={[
        {
          question: 'How is the preview iframe isolated from my browser session?',
          answer:
            'The iframe runs with sandbox="allow-scripts" without allow-same-origin, preventing preview scripts from reading cookies, DOM, or localStorage.',
        },
      ]}
      appCategory="DeveloperApplication"
    >
      <PlaygroundClient />
    </ToolPageShell>
  )
}
