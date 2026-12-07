import { getProjectBySlug } from '@/lib/search-index'
import { OG_SIZE, renderOgCard } from '@/lib/og-card'

export const size = OG_SIZE
export const contentType = 'image/png'

export default async function ProjectOgImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) {
    return renderOgCard({
      title: 'CodeRespite Open Project',
      eyebrow: 'Project Showcase',
    })
  }

  return renderOgCard({
    title: project.title,
    eyebrow: `Open Source • ${project.category.toUpperCase()}`,
    subtitle: project.description,
    accentHex: '#3b82f6',
  })
}
