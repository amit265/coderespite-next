'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ShareUrlButton } from '@/components/tools/ShareUrlButton'
import { generateQrMatrix, qrMatrixToSvg } from '@/lib/tools/qr'
import { analytics } from '@/lib/analytics'
import { Check, Copy, Download, Globe, AlertTriangle } from 'lucide-react'

export function QrGeneratorClient() {
  const searchParams = useSearchParams()
  const [text, setText] = useState(() => searchParams.get('data') || 'https://coderespite.in')
  const [size, setSize] = useState(256)
  const [fgColor, setFgColor] = useState('#09090b')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [copiedSvg, setCopiedSvg] = useState(false)

  const qrResult = useMemo(() => {
    const trimmed = text.trim()
    if (!trimmed) return { svg: '', version: 0, error: null as string | null }
    try {
      const { matrix, version } = generateQrMatrix(trimmed)
      const svg = qrMatrixToSvg(matrix, fgColor, bgColor, 4)
      return { svg, version, error: null as string | null }
    } catch (err) {
      return {
        svg: '',
        version: 0,
        error: err instanceof Error ? err.message : 'Unable to encode payload.',
      }
    }
  }, [text, fgColor, bgColor])

  const handleDownloadSvg = () => {
    if (!qrResult.svg) return
    const blob = new Blob([qrResult.svg], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'coderespite-qr.svg'
    link.click()
    URL.revokeObjectURL(url)
    analytics.trackEvent('tool_run', { tool: 'qr-generator', format: 'svg' })
  }

  const handleDownloadPng = () => {
    if (!qrResult.svg) return
    const img = new Image()
    const svgBlob = new Blob([qrResult.svg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, size, size)
        const pngUrl = canvas.toDataURL('image/png')
        const link = document.createElement('a')
        link.href = pngUrl
        link.download = 'coderespite-qr.png'
        link.click()
        analytics.trackEvent('tool_run', { tool: 'qr-generator', format: 'png' })
      }
      URL.revokeObjectURL(url)
    }
    img.src = url
  }

  const handleCopySvg = async () => {
    if (!qrResult.svg) return
    try {
      await navigator.clipboard.writeText(qrResult.svg)
      setCopiedSvg(true)
      setTimeout(() => setCopiedSvg(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <Card>
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Globe className="h-4 w-4 text-violet-500" aria-hidden="true" />
              QR Parameters (100% Offline)
            </CardTitle>
            <ShareUrlButton toolSlug="qr-generator" buildQuery={() => ({ data: text })} />
          </CardHeader>
          <CardContent className="p-4 space-y-4 text-sm">
            <div className="space-y-1.5">
              <label htmlFor="qr-data-input" className="text-xs font-semibold text-muted-foreground">
                Payload (URL or Text, up to 152 UTF-8 bytes)
              </label>
              <input
                id="qr-data-input"
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="https://coderespite.in"
                className="w-full h-9 px-3 rounded-lg border border-border bg-card font-mono text-xs outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="qr-size-select" className="text-xs font-semibold text-muted-foreground">
                PNG Export Size
              </label>
              <select
                id="qr-size-select"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full h-9 px-3 rounded-lg border border-border bg-card font-mono text-xs outline-none"
              >
                <option value={256}>256 × 256 px</option>
                <option value={512}>512 × 512 px</option>
                <option value={1024}>1024 × 1024 px</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="qr-fg-color" className="text-xs font-semibold text-muted-foreground">
                  Foreground
                </label>
                <input
                  id="qr-fg-color"
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-full h-9 p-1 rounded border border-border bg-card cursor-pointer"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="qr-bg-color" className="text-xs font-semibold text-muted-foreground">
                  Background
                </label>
                <input
                  id="qr-bg-color"
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full h-9 p-1 rounded border border-border bg-card cursor-pointer"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-7 flex flex-col items-center">
        <Card className="p-6 flex flex-col items-center justify-center border-border/40 bg-card/60 w-full">
          {qrResult.error ? (
            <div role="alert" className="p-4 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{qrResult.error}</span>
            </div>
          ) : qrResult.svg ? (
            <>
              <div
                className="p-3 rounded-xl border border-border bg-white shadow-lg w-52 h-52 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                aria-label={`QR Code preview for ${text}`}
                dangerouslySetInnerHTML={{ __html: qrResult.svg }}
              />
              <div className="text-[11px] font-mono text-muted-foreground mt-3">
                ISO 18004 Version {qrResult.version} • ECC Level M • Zero network calls
              </div>
              <div className="flex flex-wrap justify-center gap-2.5 mt-5">
                <Button variant="primary" size="sm" onClick={handleDownloadPng} className="text-xs">
                  <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Download PNG
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownloadSvg} className="text-xs">
                  <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Download SVG
                </Button>
                <Button variant="secondary" size="sm" onClick={handleCopySvg} className="text-xs">
                  {copiedSvg ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
                  {copiedSvg ? 'Copied SVG' : 'Copy SVG'}
                </Button>
              </div>
            </>
          ) : (
            <p className="text-xs text-muted-foreground py-12">Enter a URL or text payload to render a QR code locally.</p>
          )}
        </Card>
      </div>
    </div>
  )
}
