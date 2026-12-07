'use client'

import { Suspense, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { TOOLS_REGISTRY, type ToolCategory } from '@/lib/data/tools-data'
import { ArrowRight, Search, Wrench } from 'lucide-react'

const CATEGORIES: Array<'All' | ToolCategory> = [
  'All',
  'Formatting & Data',
  'Security & Encoding',
  'Web & CSS',
  'SEO & Sitemaps',
  'Media & SVG',
]

function ToolsCatalogInner({ initialQuery }: { initialQuery: string }) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ToolCategory>('All')
  const [query, setQuery] = useState(initialQuery)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return TOOLS_REGISTRY.filter((tool) => {
      const catOk = selectedCategory === 'All' || tool.category === selectedCategory
      if (!catOk) return false
      if (!q) return true
      return `${tool.title} ${tool.description} ${tool.keywords.join(' ')} ${tool.category}`
        .toLowerCase()
        .includes(q)
    })
  }, [query, selectedCategory])

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tools by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-secondary/50 text-muted-foreground border-border/50 hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="tools-filter-input" className="visually-hidden">
            Filter developer utilities
          </label>
          <Search
            className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="tools-filter-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools (JSON, JWT, MD5...)"
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-border bg-card text-xs outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((tool) => (
          <Card key={tool.slug} className="deferred-grid-item flex flex-col justify-between group h-full">
            <CardHeader className="space-y-3 pb-4">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg border ${tool.color} flex items-center justify-center`}>
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-secondary text-muted-foreground border border-border/40">
                  {tool.category}
                </span>
              </div>
              <div className="space-y-1.5">
                <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {tool.title}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {tool.description}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href={tool.href} className="block">
                <Button variant="secondary" size="sm" className="w-full">
                  <span>Launch Tool</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 rounded-xl border border-dashed border-border/60 text-sm text-muted-foreground">
          No utilities match &quot;{query}&quot;.
        </div>
      )}
    </div>
  )
}

function ToolsCatalogWithParams() {
  const searchParams = useSearchParams()
  const urlQuery = searchParams.get('q') || ''
  return <ToolsCatalogInner key={urlQuery} initialQuery={urlQuery} />
}

export function ToolsCatalogClient() {
  return (
    <Suspense fallback={<ToolsCatalogInner initialQuery="" />}>
      <ToolsCatalogWithParams />
    </Suspense>
  )
}
