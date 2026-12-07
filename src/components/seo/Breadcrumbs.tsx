import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { JsonLd, buildBreadcrumbSchema } from '@/components/seo/JsonLd'

export interface BreadcrumbItem {
  name: string
  href: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const fullItems: BreadcrumbItem[] = [{ name: 'Home', href: '/' }, ...items]

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(fullItems)} />
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground font-medium"
      >
        <ol className="flex flex-wrap items-center gap-1.5">
          {fullItems.map((item, idx) => {
            const isLast = idx === fullItems.length - 1
            return (
              <li key={item.href + idx} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3 w-3 text-muted-foreground/50 shrink-0" aria-hidden="true" />}
                {isLast ? (
                  <span className="text-foreground font-semibold truncate max-w-[260px]" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors inline-flex items-center gap-1"
                  >
                    {idx === 0 && <Home className="h-3 w-3 shrink-0" aria-hidden="true" />}
                    <span>{item.name}</span>
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
