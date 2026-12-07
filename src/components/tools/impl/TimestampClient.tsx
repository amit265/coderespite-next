'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { Clock, ArrowRightLeft, Calendar, Copy, Check } from 'lucide-react'

export function TimestampClient() {
  const [clock, setClock] = useState({
    unix: 0,
    local: '',
    utc: '',
  })

  const [epochInput, setEpochInput] = useState('1765000000')
  const [epochResult, setEpochResult] = useState<{
    gmt: string
    local: string
    iso: string
    unit: 'seconds' | 'milliseconds'
  } | null>(null)

  const [dateInput, setDateInput] = useState({
    year: 2026,
    month: 12,
    day: 7,
    hours: 12,
    minutes: 0,
    seconds: 0,
  })
  const [dateResult, setDateResult] = useState<{ seconds: number; millis: number } | null>(null)
  const [copiedUnix, setCopiedUnix] = useState(false)

  useEffect(() => {
    const syncNow = () => {
      const now = new Date()
      setClock({
        unix: Math.floor(now.getTime() / 1000),
        local: now.toLocaleString(),
        utc: now.toUTCString(),
      })
    }

    const frame = requestAnimationFrame(syncNow)
    const timer = setInterval(syncNow, 1000)

    return () => {
      cancelAnimationFrame(frame)
      clearInterval(timer)
    }
  }, [])

  const handleEpochConvert = () => {
    const num = Number(epochInput.trim())
    if (!epochInput.trim() || Number.isNaN(num)) return
    const isMillis = Math.abs(num) > 99_999_999_999
    const date = new Date(isMillis ? num : num * 1000)
    if (Number.isNaN(date.getTime())) return

    setEpochResult({
      gmt: date.toUTCString(),
      local: date.toLocaleString(),
      iso: date.toISOString(),
      unit: isMillis ? 'milliseconds' : 'seconds',
    })
    analytics.trackEvent('tool_run', { tool: 'timestamp', mode: 'epoch_to_date' })
  }

  const handleDateConvert = () => {
    const { year, month, day, hours, minutes, seconds } = dateInput
    const date = new Date(year, month - 1, day, hours, minutes, seconds)
    const millis = date.getTime()
    setDateResult({
      seconds: Math.floor(millis / 1000),
      millis,
    })
    analytics.trackEvent('tool_run', { tool: 'timestamp', mode: 'date_to_epoch' })
  }

  const handleCopyCurrent = async () => {
    try {
      await navigator.clipboard.writeText(String(clock.unix))
      setCopiedUnix(true)
      setTimeout(() => setCopiedUnix(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-violet-500/20 bg-gradient-to-br from-card/30 to-violet-500/5">
        <CardContent className="p-5 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-400 flex items-center justify-center border border-violet-500/20">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                Current Unix Epoch (Seconds)
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-mono font-black text-violet-700 dark:text-violet-400">
                  {clock.unix || '...'}
                </span>
                <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px]" onClick={() => void handleCopyCurrent()}>
                  {copiedUnix ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                </Button>
              </div>
            </div>
          </div>
          <div className="text-xs space-y-1 font-mono text-muted-foreground">
            <div><span className="font-bold text-foreground">Local:</span> {clock.local || 'Loading...'}</div>
            <div><span className="font-bold text-foreground">UTC:</span> {clock.utc || 'Loading...'}</div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card className="flex flex-col">
          <CardHeader className="py-3 border-b border-border/40 bg-secondary/15">
            <CardTitle className="text-xs font-bold tracking-wider font-mono flex items-center gap-2">
              <ArrowRightLeft className="h-4 w-4 text-violet-500" aria-hidden="true" />
              EPOCH_TO_DATE
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="epoch-input" className="text-xs font-semibold text-muted-foreground">
                  Timestamp (seconds or milliseconds)
                </label>
                <div className="flex gap-2">
                  <input
                    id="epoch-input"
                    type="text"
                    value={epochInput}
                    onChange={(e) => setEpochInput(e.target.value)}
                    placeholder="e.g. 1784024332"
                    className="flex-1 h-9 px-3 rounded-lg border border-border bg-card font-mono text-xs outline-none focus:ring-1 focus:ring-primary"
                  />
                  <Button onClick={handleEpochConvert} size="sm">Convert</Button>
                </div>
              </div>

              {epochResult && (
                <div className="p-4 rounded-lg bg-secondary/20 border border-border/40 space-y-2.5 font-mono text-xs">
                  <div className="text-[10px] text-primary font-bold uppercase">
                    Detected unit: {epochResult.unit}
                  </div>
                  <div>
                    <span className="text-[10px] text-violet-700 dark:text-violet-400 font-bold block uppercase">UTC / GMT</span>
                    <span className="text-foreground">{epochResult.gmt}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-violet-700 dark:text-violet-400 font-bold block uppercase">Local Time</span>
                    <span className="text-foreground">{epochResult.local}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-violet-700 dark:text-violet-400 font-bold block uppercase">ISO 8601</span>
                    <span className="text-foreground break-all">{epochResult.iso}</span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="py-3 border-b border-border/40 bg-secondary/15">
            <CardTitle className="text-xs font-bold tracking-wider font-mono flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-500" aria-hidden="true" />
              DATE_TO_EPOCH
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {(['year', 'month', 'day'] as const).map((field) => (
                  <div key={field} className="space-y-1">
                    <label htmlFor={`dt-${field}`} className="text-[10px] font-bold text-muted-foreground uppercase">
                      {field}
                    </label>
                    <input
                      id={`dt-${field}`}
                      type="number"
                      value={dateInput[field]}
                      onChange={(e) => setDateInput({ ...dateInput, [field]: Number(e.target.value) })}
                      className="w-full h-8 px-2 rounded border border-border bg-card text-center font-mono text-xs outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(['hours', 'minutes', 'seconds'] as const).map((field) => (
                  <div key={field} className="space-y-1">
                    <label htmlFor={`dt-${field}`} className="text-[10px] font-bold text-muted-foreground uppercase">
                      {field}
                    </label>
                    <input
                      id={`dt-${field}`}
                      type="number"
                      value={dateInput[field]}
                      onChange={(e) => setDateInput({ ...dateInput, [field]: Number(e.target.value) })}
                      className="w-full h-8 px-2 rounded border border-border bg-card text-center font-mono text-xs outline-none"
                    />
                  </div>
                ))}
              </div>

              <Button onClick={handleDateConvert} className="w-full h-9 text-xs">
                Convert to Epoch
              </Button>

              {dateResult && (
                <div className="p-4 rounded-lg bg-secondary/20 border border-border/40 space-y-2.5 font-mono text-xs">
                  <div>
                    <span className="text-[10px] text-blue-700 dark:text-blue-400 font-bold block uppercase">Epoch Seconds</span>
                    <span className="text-foreground select-all">{dateResult.seconds}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-blue-700 dark:text-blue-400 font-bold block uppercase">Epoch Milliseconds</span>
                    <span className="text-foreground select-all">{dateResult.millis}</span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
