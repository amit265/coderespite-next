'use client'

import { useState, useMemo } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { RESOURCES_REGISTRY, type ResourceItem } from '@/lib/data/hubs-data'
import { ArrowUpRight, Library } from 'lucide-react'

const CATEGORIES: Array<'All' | ResourceItem['category']> = [
  'All',
  'UI & Icons',
  'AI & LLMs',
  'APIs & Auth',
  'Databases',
  'Hosting & Infra',
  'Testing & Perf',
]

export function ResourcesClient() {
  const [selected, setSelected] = useState<'All' | ResourceItem['category']>('All')

  const filtered = useMemo(
    () =>
      selected === 'All'
        ? RESOURCES_REGISTRY
        : RESOURCES_REGISTRY.filter((r) => r.category === selected),
    [selected]
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter developer resources by category">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            aria-pressed={selected === category}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              selected === category
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-secondary/50 text-muted-foreground border-border/50 hover:text-foreground'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((res) => (
          <Card key={res.title} className="flex flex-col justify-between group h-full">
            <CardHeader className="space-y-3 pb-4">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-700 dark:text-violet-400 flex items-center justify-center">
                  <Library className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase bg-secondary text-muted-foreground border border-border/40 tracking-wider">
                  {res.category}
                </span>
              </div>
              <div className="space-y-1.5">
                <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {res.title}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {res.description}
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {res.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted/60 text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button variant="secondary" size="sm" className="w-full text-xs">
                  <span>Visit {res.title}</span>
                  <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
