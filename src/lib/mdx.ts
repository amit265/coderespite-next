import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { FrontMatter, MdxDocument } from '@/lib/types'

const CONTENT_PATH = path.join(process.cwd(), 'src/content')

export function estimateReadingTimeMinutes(text: string): number {
  const words = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*`_\-[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

  return Math.max(1, Math.ceil(words / 200))
}

export interface HeadingItem {
  id: string
  text: string
  level: 2 | 3
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function extractMdxHeadings(mdxSource: string): HeadingItem[] {
  const lines = mdxSource.split('\n')
  const headings: HeadingItem[] = []
  let inCodeFence = false

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (line.startsWith('```')) {
      inCodeFence = !inCodeFence
      continue
    }
    if (inCodeFence) continue

    const h2 = line.match(/^##\s+(.+)$/)
    const h1 = line.match(/^#\s+(.+)$/)
    const h3 = line.match(/^###\s+(.+)$/)

    if (h1) {
      const text = h1[1].trim()
      headings.push({ id: slugifyHeading(text), text, level: 2 })
    } else if (h2) {
      const text = h2[1].trim()
      headings.push({ id: slugifyHeading(text), text, level: 2 })
    } else if (h3) {
      const text = h3[1].trim()
      headings.push({ id: slugifyHeading(text), text, level: 3 })
    }
  }

  return headings
}

export async function getFileBySlug(
  collection: string,
  slugSegments: string | string[]
): Promise<MdxDocument> {
  const slugPath = Array.isArray(slugSegments)
    ? slugSegments.join('/')
    : slugSegments
  const filePath = path.join(CONTENT_PATH, collection, `${slugPath}.mdx`)

  if (!fs.existsSync(filePath)) {
    throw new Error(`Content not found: ${collection}/${slugPath}`)
  }

  const source = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(source)
  const readingTimeMinutes = estimateReadingTimeMinutes(content)

  return {
    frontMatter: {
      ...(data as Omit<FrontMatter, 'slug'>),
      slug: slugPath,
      title: String(data.title || slugPath),
      date: String(data.date || '2026-07-15'),
      readingTimeMinutes,
    },
    mdxSource: content,
  }
}

export async function getAllFilesFrontMatter(
  collection: string
): Promise<FrontMatter[]> {
  const collectionPath = path.join(CONTENT_PATH, collection)
  if (!fs.existsSync(collectionPath)) {
    return []
  }

  const getFilesRecursively = (dir: string): string[] => {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    const files = entries
      .filter((file) => !file.isDirectory() && file.name.endsWith('.mdx'))
      .map((file) => path.join(dir, file.name))

    const folders = entries.filter((file) => file.isDirectory())
    for (const folder of folders) {
      files.push(...getFilesRecursively(path.join(dir, folder.name)))
    }

    return files
  }

  const allPaths = getFilesRecursively(collectionPath)

  return allPaths
    .map((filePath): FrontMatter => {
      const relativePath = path.relative(collectionPath, filePath)
      const slug = relativePath.replace(/\.mdx$/, '').replace(/\\/g, '/')
      const source = fs.readFileSync(filePath, 'utf8')
      const { data, content } = matter(source)

      return {
        ...(data as Omit<FrontMatter, 'slug'>),
        slug,
        title: String(data.title || slug),
        date: String(data.date || '2026-07-15'),
        readingTimeMinutes: estimateReadingTimeMinutes(content),
      }
    })
    .sort((a, b) => {
      const dateA = a.date ? new Date(a.date).getTime() : 0
      const dateB = b.date ? new Date(b.date).getTime() : 0
      return dateB - dateA
    })
}
