'use client'

import { useState, useMemo } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { FileCode, Check, Copy, Terminal, Trash2 } from 'lucide-react'

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function MetaTagGeneratorClient() {
  const [params, setParams] = useState({
    title: 'CodeRespite — Developer Utilities & AI Workspace',
    description:
      'Fast offline developer tools, AI assistants, learning guides, and debugging manuals.',
    url: 'https://coderespite.in',
    image: 'https://coderespite.in/og-image.png',
  })
  const [copied, setCopied] = useState(false)

  const output = useMemo(() => {
    const t = escapeAttr(params.title)
    const d = escapeAttr(params.description)
    const u = escapeAttr(params.url)
    const img = escapeAttr(params.image)

    return `<!-- Primary Meta Tags -->
<title>${t}</title>
<meta name="title" content="${t}" />
<meta name="description" content="${d}" />
<link rel="canonical" href="${u}" />

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website" />
<meta property="og:url" content="${u}" />
<meta property="og:title" content="${t}" />
<meta property="og:description" content="${d}" />
<meta property="og:image" content="${img}" />

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:url" content="${u}" />
<meta name="twitter:title" content="${t}" />
<meta name="twitter:description" content="${d}" />
<meta name="twitter:image" content="${img}" />`
  }, [params])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output)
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
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Terminal className="h-4 w-4 text-violet-500" aria-hidden="true" />
              SEO Parameters
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 text-[10px] px-2 text-destructive"
              onClick={() => setParams({ title: '', description: '', url: '', image: '' })}
            >
              <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
              Clear
            </Button>
          </CardHeader>
          <CardContent className="p-4 space-y-3.5 text-sm">
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground">
                <label htmlFor="meta-title">Meta Title</label>
                <span className={params.title.length > 60 ? 'text-amber-400' : 'text-emerald-700 dark:text-emerald-400'}>
                  {params.title.length}/60 chars
                </span>
              </div>
              <input
                id="meta-title"
                type="text"
                value={params.title}
                onChange={(e) => setParams({ ...params, title: e.target.value })}
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground">
                <label htmlFor="meta-desc">Meta Description</label>
                <span className={params.description.length > 160 ? 'text-amber-400' : 'text-emerald-700 dark:text-emerald-400'}>
                  {params.description.length}/160 chars
                </span>
              </div>
              <textarea
                id="meta-desc"
                value={params.description}
                onChange={(e) => setParams({ ...params, description: e.target.value })}
                className="w-full h-20 p-2.5 rounded border border-border bg-card font-mono text-xs outline-none resize-none"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="meta-url" className="text-[10px] font-bold text-muted-foreground uppercase">
                Canonical URL
              </label>
              <input
                id="meta-url"
                type="url"
                value={params.url}
                onChange={(e) => setParams({ ...params, url: e.target.value })}
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="meta-img" className="text-[10px] font-bold text-muted-foreground uppercase">
                OG Image URL (1200×630)
              </label>
              <input
                id="meta-img"
                type="url"
                value={params.image}
                onChange={(e) => setParams({ ...params, image: e.target.value })}
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <Card className="p-4 border-border/60 bg-card">
          <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-2">
            Live Google SERP Snippet Preview
          </div>
          <div className="space-y-1">
            <div className="text-xs text-emerald-500 font-mono truncate">{params.url || 'https://coderespite.in'}</div>
            <div className="text-base font-semibold text-blue-700 dark:text-blue-400 truncate">
              {params.title || 'Page Title Preview'}
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {params.description || 'Meta description snippet preview...'}
            </p>
          </div>
        </Card>

        <Card className="border-border/40 bg-card/60">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <span className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              HTML_META_TAGS
            </span>
            <Button variant="secondary" size="sm" className="h-7 text-xs px-2.5" onClick={() => void handleCopy()}>
              {copied ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
              {copied ? 'Copied' : 'Copy Tags'}
            </Button>
          </CardHeader>
          <CardContent className="p-4 bg-black/10">
            <pre className="font-mono text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed overflow-x-auto whitespace-pre-wrap">
              <code>{output}</code>
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
