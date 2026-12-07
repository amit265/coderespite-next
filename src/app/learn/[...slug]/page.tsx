import { notFound } from 'next/navigation'
import { absoluteUrl, buildPageMetadata } from '@/lib/seo'
import { getAllFilesFrontMatter, getFileBySlug } from '@/lib/mdx'
import { MdxArticleLayout } from '@/components/mdx/MdxArticleLayout'

export async function generateStaticParams() {
  const articles = await getAllFilesFrontMatter('learn')
  return articles.map((doc) => ({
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
    const doc = await getFileBySlug('learn', slug)
    return buildPageMetadata({
      title: doc.frontMatter.title,
      description:
        doc.frontMatter.description ||
        doc.frontMatter.summary ||
        doc.frontMatter.title,
      path: `/learn/${doc.frontMatter.slug}`,
      keywords: doc.frontMatter.tags ?? [],
      type: 'article',
      publishedTime: doc.frontMatter.date,
      image: absoluteUrl(`/api/og?kind=learn&slug=${encodeURIComponent(doc.frontMatter.slug)}`),
    })
  } catch {
    return { title: 'Guide Not Found' }
  }
}

export default async function LearnArticlePage({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params
  let doc
  try {
    doc = await getFileBySlug('learn', slug)
  } catch {
    notFound()
  }

  return (
    <MdxArticleLayout
      doc={doc}
      pillarLabel={`Learn • ${doc.frontMatter.category || 'Engineering'}`}
      breadcrumbs={[
        { name: 'Learning Hub', href: '/learn' },
        { name: doc.frontMatter.title, href: `/learn/${doc.frontMatter.slug}` },
      ]}
      path={`/learn/${doc.frontMatter.slug}`}
    />
  )
}
