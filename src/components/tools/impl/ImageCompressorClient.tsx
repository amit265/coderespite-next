'use client'

import { useState, useRef } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { Image as ImageIcon, Play, Download, Upload, Loader2 } from 'lucide-react'

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function ImageCompressorClient() {
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [originalBytes, setOriginalBytes] = useState(0)
  const [compressedSrc, setCompressedSrc] = useState<string | null>(null)
  const [compressedBytes, setCompressedBytes] = useState(0)
  const [quality, setQuality] = useState(0.8)
  const [format, setFormat] = useState<'image/webp' | 'image/jpeg'>('image/webp')
  const [maxWidth, setMaxWidth] = useState(1600)
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setOriginalBytes(file.size)

    const reader = new FileReader()
    reader.onload = (event) => {
      const res = event.target?.result
      if (typeof res === 'string') {
        setImageSrc(res)
        setCompressedSrc(null)
        setCompressedBytes(0)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleCompress = () => {
    if (!imageSrc) return
    setLoading(true)

    const img = new window.Image()
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1
      const targetW = Math.round(img.width * scale)
      const targetH = Math.round(img.height * scale)

      const canvas = document.createElement('canvas')
      canvas.width = targetW
      canvas.height = targetH
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        setLoading(false)
        return
      }

      ctx.drawImage(img, 0, 0, targetW, targetH)
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setLoading(false)
            return
          }
          setCompressedBytes(blob.size)
          const reader = new FileReader()
          reader.onload = () => {
            if (typeof reader.result === 'string') {
              setCompressedSrc(reader.result)
            }
            setLoading(false)
            analytics.trackEvent('tool_run', { tool: 'image-compressor', format })
          }
          reader.readAsDataURL(blob)
        },
        format,
        quality
      )
    }
    img.src = imageSrc
  }

  const handleDownload = () => {
    if (!compressedSrc) return
    const ext = format === 'image/webp' ? 'webp' : 'jpg'
    const link = document.createElement('a')
    link.href = compressedSrc
    link.download = `compressed-coderespite.${ext}`
    link.click()
  }

  const savedPercent =
    originalBytes > 0 && compressedBytes > 0
      ? Math.max(0, Math.round(((originalBytes - compressedBytes) / originalBytes) * 100))
      : 0

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
      <Card className="flex flex-col justify-between">
        <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
          <span className="text-xs font-semibold flex items-center gap-1.5 font-mono">
            <Upload className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
            IMAGE_INPUT_CONFIG
          </span>
          {imageSrc && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 text-[10px] text-destructive px-2"
              onClick={() => {
                setImageSrc(null)
                setCompressedSrc(null)
                setOriginalBytes(0)
                setCompressedBytes(0)
              }}
            >
              Clear
            </Button>
          )}
        </CardHeader>
        <CardContent className="p-6 space-y-5 text-sm flex-1 flex flex-col justify-center">
          {!imageSrc ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="border border-dashed border-border hover:border-violet-500/40 rounded-xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-colors space-y-3 w-full"
            >
              <Upload className="h-10 w-10 text-muted-foreground/40" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-foreground/90 text-sm">Choose an image to compress</p>
                <p className="text-xs text-muted-foreground">Supports PNG, JPG, and WebP locally via Canvas</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </button>
          ) : (
            <div className="space-y-4">
              <div className="rounded-lg overflow-hidden border border-border/60 bg-black/10 flex items-center justify-center p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageSrc} alt="Uploaded source preview" className="max-h-[180px] object-contain" />
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                Original Size: <span className="text-foreground font-semibold">{formatBytes(originalBytes)}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="img-format" className="text-xs font-semibold text-muted-foreground">
                    Output Format
                  </label>
                  <select
                    id="img-format"
                    value={format}
                    onChange={(e) => setFormat(e.target.value as 'image/webp' | 'image/jpeg')}
                    className="w-full h-9 px-2.5 rounded-lg border border-border bg-card text-xs font-mono"
                  >
                    <option value="image/webp">WebP (Smallest)</option>
                    <option value="image/jpeg">JPEG</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label htmlFor="img-max-w" className="text-xs font-semibold text-muted-foreground">
                    Max Width (px)
                  </label>
                  <input
                    id="img-max-w"
                    type="number"
                    min={200}
                    max={4000}
                    value={maxWidth}
                    onChange={(e) => setMaxWidth(Number(e.target.value) || 1600)}
                    className="w-full h-9 px-2.5 rounded-lg border border-border bg-card text-xs font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <label htmlFor="img-quality" className="text-muted-foreground">
                    Quality
                  </label>
                  <span className="font-semibold">{Math.round(quality * 100)}%</span>
                </div>
                <input
                  id="img-quality"
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={quality}
                  onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full h-1.5 rounded-lg cursor-pointer bg-secondary"
                />
              </div>

              <Button onClick={handleCompress} disabled={loading} className="w-full h-10 text-xs font-semibold">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    Compressing...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    Compress Image Locally
                  </>
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
          <span className="text-xs font-semibold flex items-center gap-1.5 font-mono">
            <ImageIcon className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            COMPRESSED_OUTPUT
          </span>
          {compressedSrc && (
            <Button variant="primary" size="sm" className="h-7 text-xs px-2.5" onClick={handleDownload}>
              <Download className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Download
            </Button>
          )}
        </CardHeader>
        <CardContent className="p-6 flex-1 flex flex-col items-center justify-center bg-black/5">
          {compressedSrc ? (
            <div className="space-y-4 w-full">
              <div className="rounded-lg overflow-hidden border border-border/60 bg-black/20 flex items-center justify-center p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={compressedSrc} alt="Compressed preview" className="max-h-[220px] object-contain" />
              </div>
              <div className="p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-mono text-center">
                Output: {formatBytes(compressedBytes)} — Saved {savedPercent}%
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground space-y-2">
              <ImageIcon className="h-8 w-8 text-muted-foreground/30 mx-auto" aria-hidden="true" />
              <p className="text-sm font-semibold text-foreground/80">Compressed Preview</p>
              <p className="text-xs max-w-xs mx-auto">
                Upload an image and click Compress to compare WebP/JPEG payload savings.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
