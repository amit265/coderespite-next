'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ShareUrlButton } from '@/components/tools/ShareUrlButton'
import { Palette, Check, Copy } from 'lucide-react'

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return [99, 102, 241]
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  if ([r, g, b].some(Number.isNaN)) return [99, 102, 241]
  return [r, g, b]
}

function relativeLuminance(r: number, g: number, b: number): number {
  const lin = [r, g, b].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
}

function contrastRatio(lum1: number, lum2: number): number {
  const [bright, dark] = lum1 > lum2 ? [lum1, lum2] : [lum2, lum1]
  return Number(((bright + 0.05) / (dark + 0.05)).toFixed(2))
}

export function ColorPickerClient() {
  const searchParams = useSearchParams()
  const [color, setColor] = useState(() => {
    const param = searchParams.get('hex')
    return param && /^#[0-9a-fA-F]{6}$/.test(param) ? param : '#6366f1'
  })
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const formats = useMemo(() => {
    const [r, g, b] = hexToRgbTuple(color)
    const rN = r / 255
    const gN = g / 255
    const bN = b / 255
    const max = Math.max(rN, gN, bN)
    const min = Math.min(rN, gN, bN)
    const l = (max + min) / 2
    let h = 0
    let s = 0

    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      if (max === rN) h = (gN - bN) / d + (gN < bN ? 6 : 0)
      else if (max === gN) h = (bN - rN) / d + 2
      else h = (rN - gN) / d + 4
      h /= 6
    }

    const lum = relativeLuminance(r, g, b)
    return {
      hex: color.toUpperCase(),
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`,
      whiteContrast: contrastRatio(lum, 1),
      blackContrast: contrastRatio(lum, 0),
    }
  }, [color])

  const handleCopy = async (val: string, key: string) => {
    try {
      await navigator.clipboard.writeText(val)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 1800)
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
              Visual Picker
            </CardTitle>
            <ShareUrlButton toolSlug="color-picker" buildQuery={() => ({ hex: color })} />
          </CardHeader>
          <CardContent className="p-5 space-y-5">
            <div className="flex items-center gap-4">
              <label htmlFor="native-color-input" className="visually-hidden">
                Select Color
              </label>
              <input
                id="native-color-input"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-16 w-20 rounded-lg border border-border cursor-pointer bg-transparent p-1"
              />
              <div className="flex-1 space-y-1">
                <label htmlFor="hex-text-input" className="text-xs font-semibold text-muted-foreground">
                  HEX Value
                </label>
                <input
                  id="hex-text-input"
                  type="text"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg border border-border bg-card font-mono text-xs uppercase outline-none"
                />
              </div>
            </div>

            <div
              className="rounded-xl p-5 border border-border/40 flex flex-col gap-2"
              style={{ backgroundColor: color }}
            >
              <div className="text-xs font-bold text-white flex justify-between">
                <span>White text preview</span>
                <span>{formats.whiteContrast}:1 {formats.whiteContrast >= 4.5 ? '(AA Pass)' : '(Low)'}</span>
              </div>
              <div className="text-xs font-bold text-black flex justify-between">
                <span>Black text preview</span>
                <span>{formats.blackContrast}:1 {formats.blackContrast >= 4.5 ? '(AA Pass)' : '(Low)'}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-4">
        {[
          { key: 'hex', label: 'HEX', value: formats.hex },
          { key: 'rgb', label: 'RGB', value: formats.rgb },
          { key: 'hsl', label: 'HSL', value: formats.hsl },
        ].map((row) => (
          <Card key={row.key}>
            <CardContent className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {row.label}
                </div>
                <div className="font-mono text-sm font-semibold text-foreground mt-0.5 select-all">
                  {row.value}
                </div>
              </div>
              <Button variant="secondary" size="sm" onClick={() => void handleCopy(row.value, row.key)}>
                {copiedKey === row.key ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                {copiedKey === row.key ? 'Copied' : 'Copy'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
