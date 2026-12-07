import { notFound } from 'next/navigation'
import { ToolPageShell } from '@/components/workspace/ToolPageShell'
import { AIAssistantClient } from '@/components/ai/AIAssistantClient'
import { InterviewSimulatorClient } from '@/components/ai/InterviewSimulatorClient'
import { getAIBySlug } from '@/lib/data/ai-data'

export function AIShellWrapper({ slug }: { slug: string }) {
  const tool = getAIBySlug(slug)
  if (!tool) notFound()

  return (
    <ToolPageShell
      title={tool.title}
      description={tool.description}
      pillarLabel={`AI Workspace • ${tool.category}`}
      breadcrumbs={[
        { name: 'AI Workspace', href: '/ai' },
        { name: tool.shortTitle, href: tool.href },
      ]}
      path={tool.href}
      topics={tool.topics}
      relatedSlugs={tool.relatedSlugs}
      seoIntro={tool.seoIntro}
      faqs={tool.faqs}
      privacyBadge="Groq Llama 3.3 (BYOK) + Local Heuristic"
    >
      {slug === 'interview-simulator' ? (
        <InterviewSimulatorClient />
      ) : (
        <AIAssistantClient slug={slug} />
      )}
    </ToolPageShell>
  )
}
