'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { FileCode, Play, Trash2, Check, Copy } from 'lucide-react'

const SAMPLE_SVG = `<!-- Exported icon -->\n<?xml version="1.0" encoding="utf-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="40" stroke="#8b5cf6" stroke-width="6" fill="#1e1b4b" />\n</svg>`

export function SvgOptimizerClient() {
  const [svg, setSvg] = useState('')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const handleOptimize = () => {
    if (!svg.trim()) {
      setResult('')
      return
    }
    const optimized = svg
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\?xml[\s\S]*?\?>/gi, '')
      .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
      .replace(/\s+/g, ' ')
      .replace(/>\s+</g, '><')
      .trim()

    setResult(optimized)
    analytics.trackEvent('tool_run', { tool: 'svg-optimizer' })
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

  const origLen = new Blob([svg]).size
  const optLen = new Blob([result]).size
  const savedPct = origLen > 0 && optLen > 0 ? Math.max(0, Math.round(((origLen - optLen) / origLen) * 100)) : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card className="flex flex-col h-[340px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="svg-input" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              RAW_SVG_MARKUP
            </label>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setSvg(SAMPLE_SVG)}>
                Sample
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-[10px] px-2 text-destructive"
                onClick={() => {
                  setSvg('')
                  setResult('')
                }}
              >
                <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="svg-input"
              value={svg}
              onChange={(e) => setSvg(e.target.value)}
              placeholder="Paste raw SVG XML markup..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[340px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="svg-output" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              MINIFIED_SVG {result ? `(-${savedPct}%)` : ''}
            </label>
            {result && (
              <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2.5" onClick={() => void handleCopy()}>
                {copied ? <Check className="mr-1 h-3 w-3 text-emerald-500" /> : <Copy className="mr-1 h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-0 bg-black/10">
            <textarea
              id="svg-output"
              readOnly
              value={result}
              placeholder="Optimized SVG output displays here..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed text-emerald-700 dark:text-emerald-400"
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <Button onClick={handleOptimize} className="h-10 px-6 text-xs font-semibold">
        <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        Minify SVG Markup
      </Button>
    </div>
  )
}
