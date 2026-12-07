'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { FileCode, Play, Trash2, Check, Copy, AlertTriangle } from 'lucide-react'

const SAMPLE_XML =
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://coderespite.in/</loc><priority>1.0</priority></url></urlset>'

function indentXml(raw: string): string {
  const tokens = raw.replace(/>\s*</g, '><').trim().split(/(?=<)/)
  let indent = 0
  const lines: string[] = []

  for (const token of tokens) {
    if (!token.trim()) continue
    if (token.startsWith('</')) {
      indent = Math.max(0, indent - 1)
      lines.push(`${'  '.repeat(indent)}${token}`)
    } else if (
      token.startsWith('<?') ||
      token.startsWith('<!') ||
      token.endsWith('/>') ||
      /<[^>]+>[^<]*<\/[^>]+>$/.test(token)
    ) {
      lines.push(`${'  '.repeat(indent)}${token}`)
    } else if (token.startsWith('<')) {
      lines.push(`${'  '.repeat(indent)}${token}`)
      indent++
    } else {
      lines.push(`${'  '.repeat(indent)}${token}`)
    }
  }

  return lines.join('\n')
}

export function XmlFormatterClient() {
  const [xml, setXml] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleFormat = () => {
    setError(null)
    if (!xml.trim()) {
      setResult('')
      return
    }

    const parser = new DOMParser()
    const doc = parser.parseFromString(xml.trim(), 'application/xml')
    const parserErr = doc.querySelector('parsererror')
    if (parserErr) {
      setError(parserErr.textContent || 'Malformed XML syntax.')
      setResult('')
      return
    }

    setResult(indentXml(xml))
    analytics.trackEvent('tool_run', { tool: 'xml-formatter' })
  }

  const handleCopy = async () => {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card className="flex flex-col h-[380px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="xml-input" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              RAW_XML_INPUT
            </label>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setXml(SAMPLE_XML)}>
                Sample
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-[10px] px-2 text-destructive"
                onClick={() => {
                  setXml('')
                  setResult('')
                  setError(null)
                }}
              >
                <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="xml-input"
              value={xml}
              onChange={(e) => setXml(e.target.value)}
              placeholder="Paste XML markup..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[380px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="xml-output" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              VALIDATED_XML
            </label>
            {result && (
              <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2.5" onClick={() => void handleCopy()}>
                {copied ? <Check className="mr-1 h-3 w-3 text-emerald-500" /> : <Copy className="mr-1 h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-0 bg-black/10 relative">
            {error && (
              <div role="alert" className="m-3 p-3 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-mono flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}
            <textarea
              id="xml-output"
              readOnly
              value={result}
              placeholder="Validated formatted XML displays here..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed text-emerald-700 dark:text-emerald-400"
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <Button onClick={handleFormat} className="h-10 px-6 text-xs font-semibold">
        <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        Validate &amp; Format XML
      </Button>
    </div>
  )
}
