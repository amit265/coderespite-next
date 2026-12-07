'use client'

import { useState, useMemo } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { FileCode, Check, Copy, Terminal } from 'lucide-react'

export function SchemaGeneratorClient() {
  const [schemaType, setSchemaType] = useState<'TechArticle' | 'SoftwareApplication'>('TechArticle')
  const [params, setParams] = useState({
    title: 'Deep Dive into React State Management',
    author: 'Amit',
    description: 'Understand React rendering, transitions, and scheduling updates.',
    url: 'https://coderespite.in/learn/react/state-management',
  })
  const [copied, setCopied] = useState(false)

  const jsonLdString = useMemo(() => {
    const schema =
      schemaType === 'TechArticle'
        ? {
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: params.title,
            description: params.description,
            author: { '@type': 'Person', name: params.author },
            url: params.url,
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: params.title,
            description: params.description,
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            author: { '@type': 'Person', name: params.author },
            url: params.url,
          }

    return `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`
  }, [schemaType, params])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonLdString)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5">
        <Card>
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Terminal className="h-4 w-4 text-violet-500" aria-hidden="true" />
              JSON-LD Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3.5 text-sm">
            <div className="space-y-1">
              <label htmlFor="schema-type" className="text-[10px] font-bold text-muted-foreground uppercase">
                Schema Type
              </label>
              <select
                id="schema-type"
                value={schemaType}
                onChange={(e) => setSchemaType(e.target.value as 'TechArticle' | 'SoftwareApplication')}
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none"
              >
                <option value="TechArticle">TechArticle</option>
                <option value="SoftwareApplication">SoftwareApplication (Free Tool)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="schema-title" className="text-[10px] font-bold text-muted-foreground uppercase">
                Title / Name
              </label>
              <input
                id="schema-title"
                type="text"
                value={params.title}
                onChange={(e) => setParams({ ...params, title: e.target.value })}
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="schema-author" className="text-[10px] font-bold text-muted-foreground uppercase">
                Author Name
              </label>
              <input
                id="schema-author"
                type="text"
                value={params.author}
                onChange={(e) => setParams({ ...params, author: e.target.value })}
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="schema-desc" className="text-[10px] font-bold text-muted-foreground uppercase">
                Description
              </label>
              <textarea
                id="schema-desc"
                value={params.description}
                onChange={(e) => setParams({ ...params, description: e.target.value })}
                className="w-full h-20 p-2.5 rounded border border-border bg-card font-mono text-xs outline-none resize-none"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="schema-url" className="text-[10px] font-bold text-muted-foreground uppercase">
                Canonical URL
              </label>
              <input
                id="schema-url"
                type="url"
                value={params.url}
                onChange={(e) => setParams({ ...params, url: e.target.value })}
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-7">
        <Card className="border-border/40 bg-card/60">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <span className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              JSON_LD_SCRIPT_BLOCK
            </span>
            <Button variant="secondary" size="sm" className="h-7 text-xs px-2.5" onClick={() => void handleCopy()}>
              {copied ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
              {copied ? 'Copied' : 'Copy Tag'}
            </Button>
          </CardHeader>
          <CardContent className="p-4 bg-black/10">
            <pre className="font-mono text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed overflow-x-auto">
              <code>{jsonLdString}</code>
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
