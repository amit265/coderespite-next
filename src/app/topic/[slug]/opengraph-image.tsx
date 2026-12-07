import { getTopicInfo } from '@/lib/graph'
import { OG_SIZE, renderOgCard } from '@/lib/og-card'

export const size = OG_SIZE
export const contentType = 'image/png'

export default async function TopicOgImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const topic = getTopicInfo(slug)
  if (!topic) {
    return renderOgCard({
      title: 'CodeRespite Topic Hub',
      eyebrow: 'Knowledge Graph',
    })
  }

  return renderOgCard({
    title: `${topic.name} Ecosystem`,
    eyebrow: `Topic Hub • ${topic.resources.length} Connected Resources`,
    subtitle: topic.description,
    accentHex: '#8b5cf6',
  })
}
