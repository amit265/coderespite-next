import { notFound } from 'next/navigation'
import { absoluteUrl, buildPageMetadata } from '@/lib/seo'
import { getAllFilesFrontMatter, getFileBySlug } from '@/lib/mdx'
import { MdxArticleLayout } from '@/components/mdx/MdxArticleLayout'

export async function generateStaticParams() {
  const guides = await getAllFilesFrontMatter('debug')
  return guides.map((doc) => ({
    slug: doc.slug.split('/'),
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params
  try {
    const doc = await getFileBySlug('debug', slug)
    return buildPageMetadata({
      title: doc.frontMatter.title,
      description:
        doc.frontMatter.description ||
        doc.frontMatter.summary ||
        doc.frontMatter.title,
      path: `/debug/${doc.frontMatter.slug}`,
      keywords: doc.frontMatter.tags ?? [],
      type: 'article',
      publishedTime: doc.frontMatter.date,
      image: absoluteUrl(`/api/og?kind=debug&slug=${encodeURIComponent(doc.frontMatter.slug)}`),
    })
  } catch {
    return { title: 'Debug Guide Not Found' }
  }
}

export default async function DebugArticlePage({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params
  let doc
  try {
    doc = await getFileBySlug('debug', slug)
  } catch {
    notFound()
  }

  return (
    <MdxArticleLayout
      doc={doc}
      pillarLabel={`Debug • ${doc.frontMatter.category || 'Troubleshooting'}`}
      breadcrumbs={[
        { name: 'Debug Hub', href: '/debug' },
        { name: doc.frontMatter.title, href: `/debug/${doc.frontMatter.slug}` },
      ]}
      path={`/debug/${doc.frontMatter.slug}`}
    />
  )
}
