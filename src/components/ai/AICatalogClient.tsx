'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { AI_REGISTRY, type AIRegistryItem } from '@/lib/data/ai-data'
import { ArrowRight, Search, Sparkles } from 'lucide-react'

const AI_CATEGORIES: Array<'All' | AIRegistryItem['category']> = [
  'All',
  'Code & Architecture',
  'Quality & Security',
  'Docs & Prompts',
  'Career',
]

export function AICatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | AIRegistryItem['category']>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return AI_REGISTRY.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory
      if (!catOk) return false
      if (!q) return true
      return `${item.title} ${item.description} ${item.keywords.join(' ')} ${item.category}`
        .toLowerCase()
        .includes(q)
    })
  }, [query, selectedCategory])

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter AI assistants by category">
          {AI_CATEGORIES.map((category) => (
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
          <label htmlFor="ai-filter-input" className="visually-hidden">
            Filter AI assistants
          </label>
          <Search
            className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="ai-filter-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter assistants (SQL, Unit Test...)"
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-border bg-card text-xs outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((tool) => (
          <Card key={tool.slug} className="flex flex-col justify-between group h-full">
            <CardHeader className="space-y-3 pb-4">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg border ${tool.color} flex items-center justify-center`}>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-violet-500/10 text-violet-400 border border-violet-500/20">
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
                  <span>Launch Assistant</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
