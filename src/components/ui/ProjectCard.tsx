import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink, Github, Apple, ArrowRight } from 'lucide-react'

interface ProjectProps {
  title: string
  description: string
  live: string | null
  github: string
  image: string
  id: string
  path?: string
  appleStore?: string | null
}

export function ProjectCard({
  title,
  description,
  live,
  github,
  image,
  path,
  appleStore,
}: ProjectProps) {
  const safeLive = live || ''
  const isMobile = Boolean(appleStore) || safeLive.includes('play.google.com')
  const detailHref = path ? `/projects/${path}` : null

  return (
    <article className="deferred-grid-item group flex flex-col bg-secondary/30 rounded-xl overflow-hidden border border-muted hover:border-primary/50 transition-all duration-300">
      <div className="aspect-video relative overflow-hidden bg-muted">
        <Image
          src={`/projects/${image}.png`}
          alt={`${title} preview`}
          fill
          loading="lazy"
          className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {detailHref ? (
            <Link href={detailHref} className="hover:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed flex-1">
          {description}
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-auto pt-4 border-t border-muted/50">
          {safeLive && (
            <a
              href={safeLive}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              {isMobile ? 'Play Store' : 'Live Demo'}
            </a>
          )}

          {appleStore && (
            <a
              href={appleStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              <Apple className="h-3.5 w-3.5" aria-hidden="true" />
              App Store
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              Source
            </a>
          )}

          {detailHref && (
            <Link
              href={detailHref}
              className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <span>Details</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
