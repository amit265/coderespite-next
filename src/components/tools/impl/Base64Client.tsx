'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { Binary, Check, Copy, Trash2, AlertTriangle, RefreshCw, ArrowLeftRight } from 'lucide-react'

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  bytes.forEach((b) => {
    binary += String.fromCharCode(b)
  })
  return window.btoa(binary)
}

function decodeUtf8Base64(b64: string): string {
  const binary = window.atob(b64.trim())
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
}

export function Base64Client() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleProcess = () => {
    setError(null)
    if (!input.trim()) {
      setOutput('')
      return
    }

    try {
      const res = mode === 'encode' ? encodeUtf8Base64(input) : decodeUtf8Base64(input)
      setOutput(res)
      analytics.trackEvent('tool_run', { tool: 'base64', mode })
    } catch {
      setError(
        mode === 'encode'
          ? 'Failed to encode UTF-8 text.'
          : 'Invalid Base64 or non-UTF-8 byte sequence.'
      )
      setOutput('')
    }
  }

  const handleSwap = () => {
    const nextMode = mode === 'encode' ? 'decode' : 'encode'
    setMode(nextMode)
    setInput(output)
    setOutput(input)
    setError(null)
  }

  const handleClear = () => {
    setInput('')
    setOutput('')
    setError(null)
  }

  const handleCopy = async () => {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 items-center">
        <Button
          variant={mode === 'encode' ? 'primary' : 'outline'}
          onClick={() => {
            setMode('encode')
            setError(null)
          }}
          className="h-9 px-4 text-xs"
        >
          Encode Text
        </Button>
        <Button
          variant={mode === 'decode' ? 'primary' : 'outline'}
          onClick={() => {
            setMode('decode')
            setError(null)
          }}
          className="h-9 px-4 text-xs"
        >
          Decode Base64
        </Button>
        <Button variant="ghost" onClick={handleSwap} className="h-9 px-3 text-xs">
          <ArrowLeftRight className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          Swap I/O
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card className="flex flex-col h-[320px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="base64-input" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <Binary className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              {mode === 'encode' ? 'PLAIN_TEXT' : 'BASE64_INPUT'}
            </label>
            <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 text-destructive hover:bg-destructive/10" onClick={handleClear}>
              <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
              Clear
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="base64-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={mode === 'encode' ? 'Enter UTF-8 text to encode...' : 'Enter Base64 string to decode...'}
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none text-foreground placeholder-muted-foreground/40 leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[320px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="base64-output" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <Binary className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
              {mode === 'encode' ? 'BASE64_OUTPUT' : 'DECODED_TEXT'}
            </label>
            {output && (
              <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2.5" onClick={() => void handleCopy()}>
                {copied ? <Check className="mr-1 h-3 w-3 text-emerald-500" /> : <Copy className="mr-1 h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-0 relative overflow-hidden bg-black/10">
            {error && (
              <div role="alert" className="absolute inset-x-4 top-4 p-3 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-mono flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{error}</p>
              </div>
            )}
            <textarea
              id="base64-output"
              readOnly
              value={output}
              placeholder="Result will display here..."
              className={`w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed ${
                error ? 'pt-20 text-rose-700 dark:text-rose-400/60' : 'text-emerald-700 dark:text-emerald-400'
              }`}
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <Button onClick={handleProcess} className="h-10 px-6 text-xs font-semibold">
        <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        {mode === 'encode' ? 'Encode to Base64' : 'Decode from Base64'}
      </Button>
    </div>
  )
}
