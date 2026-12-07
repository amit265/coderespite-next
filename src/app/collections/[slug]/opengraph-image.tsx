import { getCollectionBySlug } from '@/lib/data/hubs-data'
import { OG_SIZE, renderOgCard } from '@/lib/og-card'

export const size = OG_SIZE
export const contentType = 'image/png'

export default async function CollectionOgImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) {
    return renderOgCard({
      title: 'Curated Developer Pack',
      eyebrow: 'Collections',
    })
  }

  return renderOgCard({
    title: collection.title,
    eyebrow: `Curated Toolkit • ${collection.items.length} Resources`,
    subtitle: collection.description,
    accentHex: '#06b6d4',
  })
}
