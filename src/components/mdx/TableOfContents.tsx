import type { HeadingItem } from '@/lib/mdx'
import { List } from 'lucide-react'

export function TableOfContents({ headings }: { headings: HeadingItem[] }) {
  if (!headings || headings.length === 0) return null

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-xl border border-border/60 bg-card/50 p-4 space-y-3"
    >
      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
        <List className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        On This Page
      </div>
      <ul className="space-y-1.5 text-xs">
        {headings.map((heading, idx) => (
          <li
            key={`${heading.id}-${idx}`}
            className={heading.level === 3 ? 'pl-3 border-l border-border/50' : ''}
          >
            <a
              href={`#${heading.id}`}
              className="block py-0.5 text-muted-foreground hover:text-primary transition-colors leading-snug"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
