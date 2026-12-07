'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { Fingerprint, Check, Copy, RefreshCw, Layers } from 'lucide-react'

function createCryptoUuid(uppercase: boolean, noHyphens: boolean, braces: boolean): string {
  let uuid = ''
  if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
    uuid = window.crypto.randomUUID()
  } else if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const bytes = new Uint8Array(16)
    window.crypto.getRandomValues(bytes)
    bytes[6] = (bytes[6] & 0x0f) | 0x40
    bytes[8] = (bytes[8] & 0x3f) | 0x80
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
    uuid = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
  }

  if (uppercase) uuid = uuid.toUpperCase()
  if (noHyphens) uuid = uuid.replace(/-/g, '')
  if (braces) uuid = `{${uuid}}`
  return uuid
}

export function UuidGeneratorClient() {
  const [count, setCount] = useState(5)
  const [uppercase, setUppercase] = useState(false)
  const [noHyphens, setNoHyphens] = useState(false)
  const [braces, setBraces] = useState(false)
  const [uuids, setUuids] = useState<string[]>([])
  const [copied, setCopied] = useState(false)

  const handleGenerate = useCallback(() => {
    const safeCount = Math.min(Math.max(count || 1, 1), 100)
    setUuids(
      Array.from({ length: safeCount }, () =>
        createCryptoUuid(uppercase, noHyphens, braces)
      )
    )
  }, [count, uppercase, noHyphens, braces])

  useEffect(() => {
    const id = requestAnimationFrame(handleGenerate)
    return () => cancelAnimationFrame(id)
  }, [handleGenerate])

  const handleCopyAll = async () => {
    if (uuids.length === 0) return
    try {
      await navigator.clipboard.writeText(uuids.join('\n'))
      setCopied(true)
      analytics.trackEvent('tool_copy', { tool: 'uuid-generator', count: uuids.length })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <Card>
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Fingerprint className="h-4 w-4 text-violet-500" aria-hidden="true" />
              Generation Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4 text-sm">
            <div className="space-y-1.5">
              <label htmlFor="uuid-count" className="text-xs font-semibold text-muted-foreground">
                Batch Quantity (1–100)
              </label>
              <input
                id="uuid-count"
                type="number"
                min={1}
                max={100}
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full h-9 px-3 rounded-lg border border-border bg-card font-mono text-xs outline-none"
              />
            </div>

            <div className="space-y-2.5 pt-2">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => setUppercase(e.target.checked)}
                  className="h-4 w-4"
                />
                <span className="text-xs font-medium">Uppercase (A-F)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={noHyphens}
                  onChange={(e) => setNoHyphens(e.target.checked)}
                  className="h-4 w-4"
                />
                <span className="text-xs font-medium">Remove hyphens</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={braces}
                  onChange={(e) => setBraces(e.target.checked)}
                  className="h-4 w-4"
                />
                <span className="text-xs font-medium">Wrap with curly braces {'{...}'}</span>
              </label>
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={() => {
            handleGenerate()
            analytics.trackEvent('tool_run', { tool: 'uuid-generator', count })
          }}
          className="w-full h-10 text-xs font-semibold"
        >
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          Generate Bulk UUIDs
        </Button>
      </div>

      <div className="lg:col-span-7">
        <Card className="flex flex-col h-[360px]">
          <CardHeader className="py-3 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
            <span className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <Layers className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              RFC4122_V4_OUTPUT ({uuids.length})
            </span>
            {uuids.length > 0 && (
              <Button variant="secondary" size="sm" className="h-7 text-xs px-2.5" onClick={() => void handleCopyAll()}>
                {copied ? <Check className="mr-1 h-3.5 w-3.5 text-emerald-500" /> : <Copy className="mr-1 h-3.5 w-3.5" />}
                {copied ? 'Copied All' : 'Copy All'}
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-4 overflow-y-auto font-mono text-xs text-emerald-700 dark:text-emerald-400 space-y-1.5">
            {uuids.map((id, idx) => (
              <div key={`${id}-${idx}`} className="select-all">
                {id}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
