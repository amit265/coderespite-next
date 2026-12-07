'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { FileCode, Play, Trash2, Check, Copy, AlertTriangle } from 'lucide-react'

const SAMPLE_YAML =
  'server:\n\tport: 8080\n\tenv:\n\t\t- development\n\t\t- production\ndatabase:\n\turl: postgres://localhost:5432/app'

export function YamlFormatterClient() {
  const [yaml, setYaml] = useState('')
  const [result, setResult] = useState('')
  const [warning, setWarning] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleFormat = () => {
    setWarning(null)
    if (!yaml.trim()) {
      setResult('')
      return
    }

    const lines = yaml.replace(/\r\n/g, '\n').split('\n')
    const hasTabs = lines.some((l) => /^\t+/.test(l))
    const formatted = lines
      .map((line) => line.replace(/^\t+/g, (tabs) => '  '.repeat(tabs.length)).trimEnd())
      .filter((line, idx, arr) => line.trim() !== '' || (idx > 0 && arr[idx - 1].trim() !== ''))
      .join('\n')

    if (hasTabs) {
      setWarning('Replaced leading tab characters with standard 2-space YAML indentation.')
    }
    setResult(formatted)
    analytics.trackEvent('tool_run', { tool: 'yaml-formatter' })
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
            <label htmlFor="yaml-input" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              RAW_YAML_INPUT
            </label>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setYaml(SAMPLE_YAML)}>
                Sample
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-[10px] px-2 text-destructive"
                onClick={() => {
                  setYaml('')
                  setResult('')
                  setWarning(null)
                }}
              >
                <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="yaml-input"
              value={yaml}
              onChange={(e) => setYaml(e.target.value)}
              placeholder="Paste YAML config..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[380px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="yaml-output" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <FileCode className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              CLEAN_YAML_OUTPUT
            </label>
            {result && (
              <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2.5" onClick={() => void handleCopy()}>
                {copied ? <Check className="mr-1 h-3 w-3 text-emerald-500" /> : <Copy className="mr-1 h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-0 bg-black/10 relative">
            {warning && (
              <div className="m-3 p-2.5 rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-300 text-xs flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{warning}</span>
              </div>
            )}
            <textarea
              id="yaml-output"
              readOnly
              value={result}
              placeholder="Formatted YAML displays here..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed text-emerald-700 dark:text-emerald-400"
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <Button onClick={handleFormat} className="h-10 px-6 text-xs font-semibold">
        <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        Format &amp; Normalize YAML
      </Button>
    </div>
  )
}
