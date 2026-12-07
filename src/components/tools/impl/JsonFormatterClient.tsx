'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ShareUrlButton } from '@/components/tools/ShareUrlButton'
import { analytics } from '@/lib/analytics'
import { Play, Copy, Check, Trash2, FileText, Code, Columns, AlertTriangle } from 'lucide-react'

const SAMPLE_JSON = {
  name: 'CodeRespite Platform',
  version: '2.0.0',
  privacy: '100% Client-Side',
  pillars: ['AI Workspace', 'Developer Utilities', 'Learning Hub', 'Debug Hub'],
  author: {
    name: 'Amit',
    github: 'https://github.com/amit265',
  },
}

export function JsonFormatterClient() {
  const searchParams = useSearchParams()
  const initialInput = searchParams.get('input') || ''

  const [input, setInput] = useState(initialInput)
  const [output, setOutput] = useState(() => {
    if (!initialInput.trim()) return ''
    try {
      return JSON.stringify(JSON.parse(initialInput), null, 2)
    } catch {
      return ''
    }
  })
  const [error, setError] = useState<string | null>(null)
  const [copySuccess, setCopySuccess] = useState(false)

  const handleFormat = (indent = 2) => {
    setError(null)
    if (!input.trim()) {
      setOutput('')
      return
    }
    try {
      const parsed: unknown = JSON.parse(input)
      setOutput(JSON.stringify(parsed, null, indent))
      analytics.trackEvent('tool_run', { tool: 'json-formatter', action: `format_${indent}` })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid JSON format')
      setOutput('')
    }
  }

  const handleMinify = () => {
    setError(null)
    if (!input.trim()) {
      setOutput('')
      return
    }
    try {
      const parsed: unknown = JSON.parse(input)
      setOutput(JSON.stringify(parsed))
      analytics.trackEvent('tool_run', { tool: 'json-formatter', action: 'minify' })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid JSON format')
      setOutput('')
    }
  }

  const handleClear = () => {
    setInput('')
    setOutput('')
    setError(null)
  }

  const handleLoadSample = () => {
    const raw = JSON.stringify(SAMPLE_JSON, null, 2)
    setInput(raw)
    setOutput(raw)
    setError(null)
  }

  const handleCopy = async () => {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopySuccess(true)
      analytics.trackEvent('tool_copy', { tool: 'json-formatter' })
      setTimeout(() => setCopySuccess(false), 2000)
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card className="flex flex-col h-[480px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-3 bg-secondary/15">
            <label htmlFor="json-input" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <Code className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              INPUT_JSON
            </label>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-7 text-xs px-2" onClick={handleLoadSample}>
                <FileText className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                Sample
              </Button>
              <Button variant="ghost" size="sm" className="h-7 text-xs px-2 text-destructive hover:bg-destructive/10" onClick={handleClear}>
                <Trash2 className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0 relative overflow-hidden">
            <textarea
              id="json-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste raw, unformatted, or minified JSON text here..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none text-foreground placeholder-muted-foreground/40 leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[480px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-3 bg-secondary/15">
            <label htmlFor="json-output" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <Columns className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
              FORMATTED_OUTPUT
            </label>
            <div className="flex items-center gap-2">
              <ShareUrlButton toolSlug="json-formatter" buildQuery={() => ({ input })} />
              {output && (
                <Button variant="secondary" size="sm" className="h-8 text-xs px-2.5" onClick={handleCopy}>
                  {copySuccess ? (
                    <>
                      <Check className="mr-1 h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0 relative overflow-hidden bg-black/10">
            {error && (
              <div role="alert" className="absolute inset-x-4 top-4 p-3 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-mono flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold">JSON Validation Error:</p>
                  <p className="leading-relaxed opacity-90">{error}</p>
                </div>
              </div>
            )}
            <textarea
              id="json-output"
              readOnly
              value={output}
              placeholder="Formatted output will display here..."
              className={`w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed ${
                error ? 'pt-24 text-rose-700 dark:text-rose-400/60' : 'text-emerald-700 dark:text-emerald-400'
              }`}
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/40 bg-secondary/10" hoverEffect={false}>
        <CardContent className="py-4 px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            Instant client-side JSON validation and pretty-printing.
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => handleFormat(2)} className="h-9 px-4 text-xs font-semibold">
              <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Format (2 Spaces)
            </Button>
            <Button onClick={() => handleFormat(4)} className="h-9 px-4 text-xs font-semibold">
              <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Format (4 Spaces)
            </Button>
            <Button variant="outline" onClick={handleMinify} className="h-9 px-4 text-xs font-semibold">
              <Code className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Minify
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
