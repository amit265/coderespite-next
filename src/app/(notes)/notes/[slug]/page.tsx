import { notFound } from 'next/navigation'
import { buildPageMetadata } from '@/lib/seo'
import { getAllFilesFrontMatter, getFileBySlug } from '@/lib/mdx'
import { MdxArticleLayout } from '@/components/mdx/MdxArticleLayout'

export async function generateStaticParams() {
  const notes = await getAllFilesFrontMatter('notes')
  return notes.map((note) => ({ slug: note.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  try {
    const doc = await getFileBySlug('notes', slug)
    return buildPageMetadata({
      title: doc.frontMatter.title,
      description:
        doc.frontMatter.summary ||
        doc.frontMatter.description ||
        doc.frontMatter.title,
      path: `/notes/${doc.frontMatter.slug}`,
      noIndex: true,
    })
  } catch {
    return { title: 'Note Not Found', robots: { index: false, follow: false } }
  }
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let doc
  try {
    doc = await getFileBySlug('notes', slug)
  } catch {
    notFound()
  }

  return (
    <MdxArticleLayout
      doc={doc}
      pillarLabel="Personal Journal"
      breadcrumbs={[
        { name: 'Field Notes', href: '/notes' },
        { name: doc.frontMatter.title, href: `/notes/${doc.frontMatter.slug}` },
      ]}
      path={`/notes/${doc.frontMatter.slug}`}
      includeArticleSchema={false}
      includeRelated={false}
    />
  )
}