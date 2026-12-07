'use client'

import { useState, useMemo } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { FileCode, Check, Copy, Terminal, Trash2 } from 'lucide-react'

function escapeXml(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function SitemapGeneratorClient() {
  const [urlsText, setUrlsText] = useState(
    'https://coderespite.in/\nhttps://coderespite.in/tools\nhttps://coderespite.in/ai\nhttps://coderespite.in/pdftoolkit'
  )
  const [changefreq, setChangefreq] = useState('weekly')
  const [priority, setPriority] = useState('0.8')
  const [copied, setCopied] = useState(false)

  const xmlOutput = useMemo(() => {
    const urls = urlsText
      .split('\n')
      .map((u) => u.trim())
      .filter(Boolean)
    const today = new Date().toISOString().split('T')[0]

    const entries = urls
      .map(
        (url) =>
          `  <url>\n    <loc>${escapeXml(url)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
      )
      .join('\n')

    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`
  }, [urlsText, changefreq, priority])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(xmlOutput)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <Card className="flex flex-col h-[260px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="sitemap-urls" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <Terminal className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              URLS_LIST (1 PER LINE)
            </label>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 text-[10px] px-2 text-destructive"
              onClick={() => setUrlsText('')}
            >
              <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
              Clear
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="sitemap-urls"
              value={urlsText}
              onChange={(e) => setUrlsText(e.target.value)}
              placeholder="Enter HTTPS URLs, one per line..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="space-y-1">
              <label htmlFor="sm-freq" className="text-[10px] font-bold text-muted-foreground uppercase">
                changefreq
              </label>
              <select
                id="sm-freq"
                value={changefreq}
                onChange={(e) => setChangefreq(e.target.value)}
                className="w-full h-9 px-2 rounded border border-border bg-card"
              >
                <option value="daily">daily</option>
                <option value="weekly">weekly</option>
                <option value="monthly">monthly</option>
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="sm-prio" className="text-[10px] font-bold text-muted-foreground uppercase">
                priority
              </label>
              <select
                id="sm-prio"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full h-9 px-2 rounded border border-border bg-card"
              >
                <option value="1.0">1.0</option>
                <option value="0.8">0.8</option>
                <option value="0.5">0.5</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-7">
        <Card className="border-border/40 bg-card/60">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <span className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              SITEMAP_XML_OUTPUT
            </span>
            <Button variant="secondary" size="sm" className="h-7 text-xs px-2.5" onClick={() => void handleCopy()}>
              {copied ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
              {copied ? 'Copied' : 'Copy XML'}
            </Button>
          </CardHeader>
          <CardContent className="p-4 bg-black/10">
            <pre className="font-mono text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed overflow-x-auto max-h-[380px]">
              <code>{xmlOutput}</code>
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
