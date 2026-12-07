'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { computeLineDiff, type DiffRow } from '@/lib/tools/diff'
import { analytics } from '@/lib/analytics'
import { Columns, Trash2, RefreshCw, ArrowLeftRight } from 'lucide-react'

export function DiffCheckerClient() {
  const [original, setOriginal] = useState(
    '{\n  "name": "coderespite",\n  "version": "1.0.0",\n  "cache": false\n}'
  )
  const [modified, setModified] = useState(
    '{\n  "name": "coderespite",\n  "version": "2.0.0",\n  "cache": true,\n  "seo": "enabled"\n}'
  )
  const [ignoreTrailing, setIgnoreTrailing] = useState(true)
  const [diffRows, setDiffRows] = useState<DiffRow[] | null>(null)

  const handleDiff = () => {
    setDiffRows(computeLineDiff(original, modified, ignoreTrailing))
    analytics.trackEvent('tool_run', { tool: 'diff-checker' })
  }

  const handleSwap = () => {
    setOriginal(modified)
    setModified(original)
    setDiffRows(null)
  }

  const handleClear = () => {
    setOriginal('')
    setModified('')
    setDiffRows(null)
  }

  const addedCount = diffRows?.filter((r) => r.type === 'added').length || 0
  const removedCount = diffRows?.filter((r) => r.type === 'removed').length || 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card className="flex flex-col h-[300px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="diff-orig" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <Columns className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              ORIGINAL_TEXT
            </label>
            <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 text-destructive" onClick={handleClear}>
              <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
              Clear Both
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="diff-orig"
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              placeholder="Paste original snippet..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[300px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="diff-mod" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <Columns className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              MODIFIED_TEXT
            </label>
            <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={handleSwap}>
              <ArrowLeftRight className="mr-1 h-3 w-3" aria-hidden="true" />
              Swap
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="diff-mod"
              value={modified}
              onChange={(e) => setModified(e.target.value)}
              placeholder="Paste modified snippet..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer select-none">
          <input
            type="checkbox"
            checked={ignoreTrailing}
            onChange={(e) => setIgnoreTrailing(e.target.checked)}
            className="h-4 w-4"
          />
          <span>Ignore trailing whitespace</span>
        </label>

        <Button onClick={handleDiff} className="h-10 px-6 text-xs font-semibold">
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          Compare Diff (LCS)
        </Button>
      </div>

      {diffRows && (
        <Card className="border-border/60 overflow-hidden">
          <CardHeader className="py-2.5 px-4 border-b border-border/40 bg-secondary/20 flex flex-row items-center justify-between text-xs font-mono">
            <span>DIFF_RESULT</span>
            <div className="flex gap-3">
              <span className="text-emerald-700 dark:text-emerald-400">+{addedCount} added</span>
              <span className="text-rose-700 dark:text-rose-400">-{removedCount} removed</span>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto font-mono text-xs">
            {diffRows.map((row, idx) => (
              <div
                key={idx}
                className={`flex items-stretch border-b border-border/10 ${
                  row.type === 'added'
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : row.type === 'removed'
                    ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
                    : 'text-muted-foreground'
                }`}
              >
                <span className="w-10 px-2 py-1 text-right select-none opacity-50 border-r border-border/20 shrink-0">
                  {row.leftLine ?? ''}
                </span>
                <span className="w-10 px-2 py-1 text-right select-none opacity-50 border-r border-border/20 shrink-0">
                  {row.rightLine ?? ''}
                </span>
                <span className="w-6 text-center py-1 select-none font-bold shrink-0">
                  {row.type === 'added' ? '+' : row.type === 'removed' ? '-' : ' '}
                </span>
                <pre className="py-1 pr-4 whitespace-pre">{row.content || ' '}</pre>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
