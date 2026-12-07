'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ShareUrlButton } from '@/components/tools/ShareUrlButton'
import { Palette, Copy, Check } from 'lucide-react'

const DIRECTIONS = [
  'to right',
  'to bottom right',
  'to bottom',
  'to top right',
  '135deg',
  '45deg',
]

export function GradientGeneratorClient() {
  const searchParams = useSearchParams()
  const [color1, setColor1] = useState(() => searchParams.get('c1') || '#8b5cf6')
  const [color2, setColor2] = useState(() => searchParams.get('c2') || '#06b6d4')
  const [direction, setDirection] = useState(() => searchParams.get('dir') || '135deg')
  const [copied, setCopied] = useState(false)

  const cssCode = `background: linear-gradient(${direction}, ${color1}, ${color2});`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cssCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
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
              <Palette className="h-4 w-4 text-violet-500" aria-hidden="true" />
              Gradient Controls
            </CardTitle>
            <ShareUrlButton
              toolSlug="gradient-generator"
              buildQuery={() => ({ c1: color1, c2: color2, dir: direction })}
            />
          </CardHeader>
          <CardContent className="p-5 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="grad-c1" className="text-xs font-semibold text-muted-foreground">
                  Start Stop
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="grad-c1"
                    type="color"
                    value={color1}
                    onChange={(e) => setColor1(e.target.value)}
                    className="h-9 w-12 rounded border border-border cursor-pointer p-0.5 bg-card"
                  />
                  <span className="font-mono text-xs">{color1}</span>
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="grad-c2" className="text-xs font-semibold text-muted-foreground">
                  End Stop
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="grad-c2"
                    type="color"
                    value={color2}
                    onChange={(e) => setColor2(e.target.value)}
                    className="h-9 w-12 rounded border border-border cursor-pointer p-0.5 bg-card"
                  />
                  <span className="font-mono text-xs">{color2}</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="grad-dir" className="text-xs font-semibold text-muted-foreground">
                Angle / Direction
              </label>
              <select
                id="grad-dir"
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-border bg-card font-mono text-xs outline-none"
              >
                {DIRECTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div
          className="h-56 rounded-xl border border-border/60 shadow-lg"
          style={{ background: `linear-gradient(${direction}, ${color1}, ${color2})` }}
          aria-label={`Gradient preview from ${color1} to ${color2}`}
        />

        <Card>
          <CardContent className="p-4 flex flex-wrap items-center justify-between gap-3">
            <pre className="font-mono text-xs text-emerald-700 dark:text-emerald-400 overflow-x-auto">
              <code>{cssCode}</code>
            </pre>
            <Button variant="secondary" size="sm" onClick={() => void handleCopy()}>
              {copied ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
              {copied ? 'Copied CSS' : 'Copy CSS'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
