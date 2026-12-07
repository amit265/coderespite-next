import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { ArrowRight, Clock, NotebookPen } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Personal Field Notes & Reflections',
  description: 'Personal essays and observations outside the main developer workbench.',
  path: '/notes',
  noIndex: true,
})

export default async function NotesIndexPage() {
  const notes = await getAllFilesFrontMatter('notes')

  return (
    <div className="space-y-10">
      <header className="space-y-4">
        <Breadcrumbs items={[{ name: 'Field Notes', href: '/notes' }]} />
        <div className="space-y-2 max-w-3xl">
          <span className="text-xs text-primary font-semibold tracking-widest uppercase">
            Personal Journal
          </span>
          <GradientHeading as="h1" className="text-3xl sm:text-4xl">
            Personal Notes & Essays
          </GradientHeading>
          <p className="text-muted-foreground text-sm sm:text-base">
            Quiet reflections preserved alongside technical writing—kept noindex so engineering pillars maintain crisp search focus.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {notes.map((note) => (
          <Link key={note.slug} href={`/notes/${note.slug}`} className="group">
            <Card className="h-full border-border/60 hover:border-primary/40 transition-colors flex flex-col justify-between">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1 text-primary font-medium">
                    <NotebookPen className="h-3 w-3" aria-hidden="true" />
                    Note
                  </span>
                  {note.readingTimeMinutes && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {note.readingTimeMinutes} min
                    </span>
                  )}
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors pt-1">
                  {note.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {note.summary || note.description}
                </p>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-border/40 text-muted-foreground">
                  <span>{note.date}</span>
                  <span className="text-primary font-medium inline-flex items-center gap-1">
                    Read Note
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}