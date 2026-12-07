'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { Key, Check, Copy, RefreshCw } from 'lucide-react'

function buildSecurePassword(
  length: number,
  includeLowercase: boolean,
  includeUppercase: boolean,
  includeNumbers: boolean,
  includeSymbols: boolean
): string {
  let charset = ''
  if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz'
  if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  if (includeNumbers) charset += '0123456789'
  if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?'
  if (!charset || typeof window === 'undefined') return ''

  const array = new Uint32Array(length)
  window.crypto.getRandomValues(array)
  let out = ''
  for (let i = 0; i < length; i++) {
    out += charset[array[i] % charset.length]
  }
  return out
}

export function PasswordGeneratorClient() {
  const [length, setLength] = useState(16)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const regenerate = useCallback(() => {
    setPassword(
      buildSecurePassword(
        length,
        includeLowercase,
        includeUppercase,
        includeNumbers,
        includeSymbols
      )
    )
  }, [length, includeLowercase, includeUppercase, includeNumbers, includeSymbols])

  useEffect(() => {
    const id = requestAnimationFrame(regenerate)
    return () => cancelAnimationFrame(id)
  }, [regenerate])

  const getStrengthMetrics = () => {
    let poolSize = 0
    if (includeLowercase) poolSize += 26
    if (includeUppercase) poolSize += 26
    if (includeNumbers) poolSize += 10
    if (includeSymbols) poolSize += 26

    if (poolSize === 0 || length === 0) {
      return { bits: 0, text: 'No entropy', color: 'text-rose-500 bg-rose-500/10 border-rose-500/20' }
    }

    const bits = Math.round(length * Math.log2(poolSize))
    if (bits >= 128) return { bits, text: 'Very Strong (128+ bits)', color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' }
    if (bits >= 80) return { bits, text: 'Strong', color: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20' }
    if (bits >= 50) return { bits, text: 'Moderate', color: 'text-green-500 bg-green-500/10 border-green-500/20' }
    return { bits, text: 'Weak', color: 'text-rose-500 bg-rose-500/10 border-rose-500/20' }
  }

  const handleCopy = async () => {
    if (!password) return
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      analytics.trackEvent('tool_copy', { tool: 'password-generator' })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  const { bits, text, color } = getStrengthMetrics()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <Card>
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Key className="h-4 w-4 text-violet-500" aria-hidden="true" />
              Entropy Options
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-5 text-sm">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label htmlFor="pwd-length" className="font-medium text-muted-foreground">
                  Password Length
                </label>
                <span className="font-mono font-bold text-foreground bg-secondary px-2 py-0.5 rounded">
                  {length} chars
                </span>
              </div>
              <input
                id="pwd-length"
                type="range"
                min="8"
                max="64"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full h-1.5 bg-secondary rounded-lg cursor-pointer"
              />
            </div>

            <fieldset className="space-y-3 pt-2">
              <legend className="visually-hidden">Character classes</legend>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeLowercase}
                  onChange={(e) => setIncludeLowercase(e.target.checked)}
                  className="h-4 w-4"
                />
                <span className="text-xs font-medium">Lowercase letters (a-z)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeUppercase}
                  onChange={(e) => setIncludeUppercase(e.target.checked)}
                  className="h-4 w-4"
                />
                <span className="text-xs font-medium">Uppercase letters (A-Z)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                  className="h-4 w-4"
                />
                <span className="text-xs font-medium">Numeric digits (0-9)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="h-4 w-4"
                />
                <span className="text-xs font-medium">Special symbols (!@#$%...)</span>
              </label>
            </fieldset>
          </CardContent>
        </Card>

        <Button
          onClick={() => {
            regenerate()
            analytics.trackEvent('tool_run', { tool: 'password-generator' })
          }}
          className="w-full h-10 text-xs font-semibold"
        >
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          Generate Password
        </Button>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <Card className="bg-black/10 border-border/40">
          <CardContent className="p-6 flex flex-col items-center justify-between min-h-[140px] gap-4">
            <span className="font-mono text-base md:text-xl text-center break-all select-all font-bold tracking-wider text-emerald-700 dark:text-emerald-400">
              {password || <span className="text-muted-foreground/50 italic">Select at least one character group...</span>}
            </span>

            {password && (
              <Button variant="secondary" size="sm" onClick={() => void handleCopy()}>
                {copied ? <Check className="mr-1 h-3.5 w-3.5 text-emerald-500" /> : <Copy className="mr-1 h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Password'}</span>
              </Button>
            )}
          </CardContent>
        </Card>

        {password && (
          <Card className={`border ${color}`}>
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Security Rating</div>
                <div className="text-sm font-extrabold">{text}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Entropy</div>
                <div className="text-sm font-mono font-bold">{bits} Bits</div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
