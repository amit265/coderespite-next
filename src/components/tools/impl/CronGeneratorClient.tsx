'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ShareUrlButton } from '@/components/tools/ShareUrlButton'
import { Clock, Check, Copy, AlertTriangle } from 'lucide-react'

const PRESETS = [
  { label: 'Every 5 min', expr: '*/5 * * * *' },
  { label: 'Hourly', expr: '0 * * * *' },
  { label: 'Daily Midnight', expr: '0 0 * * *' },
  { label: 'Weekdays 9 AM', expr: '0 9 * * 1-5' },
  { label: 'Weekly Sunday', expr: '0 0 * * 0' },
  { label: 'Monthly 1st', expr: '0 0 1 * *' },
]

function describeField(val: string, unit: string): string {
  if (val === '*') return `every ${unit}`
  if (val.startsWith('*/')) return `every ${val.slice(2)} ${unit}s`
  return `at ${unit} ${val}`
}

export function CronGeneratorClient() {
  const searchParams = useSearchParams()
  const [expression, setExpression] = useState(() => searchParams.get('expr') || '*/5 * * * *')
  const [copied, setCopied] = useState(false)

  const parsed = useMemo(() => {
    const fields = expression.trim().split(/\s+/)
    if (fields.length !== 5) {
      return {
        error:
          'Invalid cron format. Expected 5 space-separated fields: minute hour day-of-month month day-of-week.',
        description: '',
        fields: [] as string[],
      }
    }

    const [min, hour, dom, month, dow] = fields
    const desc =
      min === '0' && hour === '0'
        ? `At midnight (00:00), ${describeField(dom, 'day-of-month')}, ${describeField(month, 'month')}, ${describeField(dow, 'day-of-week')}.`
        : `${describeField(min, 'minute').replace(/^./, (c) => c.toUpperCase())}, ${describeField(hour, 'hour')}, ${describeField(dom, 'day-of-month')}, ${describeField(month, 'month')}, ${describeField(dow, 'day-of-week')}.`

    return { error: null as string | null, description: desc, fields }
  }, [expression])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(expression.trim())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15 flex flex-row flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Clock className="h-4 w-4 text-violet-500" aria-hidden="true" />
            5-Field Crontab Expression
          </CardTitle>
          <div className="flex gap-2">
            <ShareUrlButton toolSlug="cron-generator" buildQuery={() => ({ expr: expression.trim() })} />
            <Button variant="secondary" size="sm" className="h-8 text-xs px-3" onClick={() => void handleCopy()}>
              {copied ? <Check className="mr-1 h-3.5 w-3.5 text-emerald-500" /> : <Copy className="mr-1 h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor="cron-expr-input" className="text-xs font-semibold text-muted-foreground">
              Expression (minute • hour • day-of-month • month • day-of-week)
            </label>
            <input
              id="cron-expr-input"
              type="text"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              className="w-full h-12 px-4 rounded-lg border border-border bg-secondary/20 font-mono text-lg text-center tracking-widest outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {parsed.error ? (
            <div role="alert" className="p-4 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{parsed.error}</span>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-center">
                <div className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 dark:text-emerald-400 mb-1">
                  Plain English Schedule
                </div>
                <div className="text-sm sm:text-base font-semibold text-foreground">
                  &quot;{parsed.description}&quot;
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2 text-center font-mono text-xs">
                {['Minute', 'Hour', 'Day (Mo)', 'Month', 'Day (Wk)'].map((label, idx) => (
                  <div key={label} className="p-2.5 rounded-lg border border-border/50 bg-secondary/20">
                    <div className="text-[10px] text-muted-foreground uppercase">{label}</div>
                    <div className="font-bold text-primary mt-1">{parsed.fields[idx]}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2 pt-2">
            <div className="text-xs font-semibold text-muted-foreground">Common Presets</div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <Button
                  key={p.expr}
                  variant="outline"
                  size="sm"
                  onClick={() => setExpression(p.expr)}
                  className="text-xs"
                >
                  {p.label} (<span className="font-mono ml-1 text-primary">{p.expr}</span>)
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
