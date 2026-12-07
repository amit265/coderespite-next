'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SafeMarkdown } from '@/components/ui/SafeMarkdown'
import { getAIBySlug } from '@/lib/data/ai-data'
import { analytics } from '@/lib/analytics'
import {
  Sparkles,
  Terminal,
  CheckCircle,
  Check,
  HelpCircle,
  Loader2,
  Copy,
  Key,
  AlertTriangle,
  FileText,
  Trash2,
} from 'lucide-react'

const GROQ_KEY_STORAGE = 'coderespite_groq_api_key'

export function AIAssistantClient({ slug }: { slug: string }) {
  const tool = getAIBySlug(slug)
  const [input, setInput] = useState('')
  const [mode, setMode] = useState(tool?.modes?.[0]?.id || '')
  const [userApiKey, setUserApiKey] = useState('')
  const [showKeyInput, setShowKeyInput] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [responseSource, setResponseSource] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const stored = localStorage.getItem(GROQ_KEY_STORAGE)
        if (stored) setUserApiKey(stored)
      } catch {
        // Ignore storage errors
      }
    })
    return () => cancelAnimationFrame(id)
  }, [])

  if (!tool) return null

  const saveKey = (val: string) => {
    setUserApiKey(val)
    try {
      if (val.trim()) localStorage.setItem(GROQ_KEY_STORAGE, val.trim())
      else localStorage.removeItem(GROQ_KEY_STORAGE)
    } catch {
      // Ignore storage errors
    }
  }

  const handleGenerate = async () => {
    if (!input.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toolSlug: tool.slug,
          input,
          mode: mode || undefined,
          userApiKey: userApiKey.trim() || undefined,
        }),
      })

      const data = (await res.json()) as {
        content?: string
        mode?: string
        error?: string
      }

      if (!res.ok) {
        setError(data.error || 'Request failed. Please try again.')
        setLoading(false)
        return
      }

      setResult(data.content || '')
      setResponseSource(data.mode || 'heuristic')
      analytics.trackEvent('ai_generate', { tool: tool.slug, mode: data.mode || 'unknown' })
    } catch {
      setError('Network error calling AI endpoint.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/50 bg-secondary/20 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Key className="h-3.5 w-3.5 text-violet-400 shrink-0" aria-hidden="true" />
          <span>
            {userApiKey.trim()
              ? 'Using your local Groq BYOK key (Llama 3.3 70B).'
              : 'Optional: Add a free Groq API key for full Llama 3.3 70B inference, or run with server/heuristic mode.'}
          </span>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-7 text-xs"
          onClick={() => setShowKeyInput((prev) => !prev)}
        >
          {showKeyInput ? 'Hide API Key' : userApiKey.trim() ? 'Update Key' : 'Set Groq Key'}
        </Button>
      </div>

      {showKeyInput && (
        <Card className="p-4 border-violet-500/20 bg-violet-500/5">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <label htmlFor="byok-groq-input" className="text-xs font-mono font-semibold shrink-0">
              Groq API Key:
            </label>
            <input
              id="byok-groq-input"
              type="password"
              value={userApiKey}
              onChange={(e) => saveKey(e.target.value)}
              placeholder="gsk_... (stored only in your browser localStorage)"
              className="flex-1 h-9 px-3 rounded-lg border border-border bg-card font-mono text-xs outline-none"
            />
            <a
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline shrink-0"
            >
              Get free key →
            </a>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <Card className="flex flex-col h-[320px]">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
              <label htmlFor={`ai-input-${tool.slug}`} className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
                <Terminal className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
                {tool.inputLabel}
              </label>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-6 text-[10px] px-2"
                  onClick={() => setInput(tool.sampleInput)}
                >
                  <FileText className="mr-1 h-3 w-3" aria-hidden="true" />
                  Sample
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-6 text-[10px] px-2 text-destructive"
                  onClick={() => {
                    setInput('')
                    setResult(null)
                    setError(null)
                  }}
                >
                  <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
                  Clear
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <textarea
                id={`ai-input-${tool.slug}`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={tool.placeholder}
                className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none text-foreground placeholder-muted-foreground/40 leading-relaxed"
                spellCheck={false}
              />
            </CardContent>
          </Card>

          {tool.modes && tool.modes.length > 0 && (
            <div className="flex gap-2" role="group" aria-label="Assistant mode">
              {tool.modes.map((m) => (
                <Button
                  key={m.id}
                  type="button"
                  variant={mode === m.id ? 'primary' : 'outline'}
                  onClick={() => setMode(m.id)}
                  className="flex-1 h-9 text-xs"
                >
                  {m.label}
                </Button>
              ))}
            </div>
          )}

          <Button
            type="button"
            onClick={() => void handleGenerate()}
            disabled={loading || !input.trim()}
            className="w-full h-10 text-xs font-semibold"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                Running Assistant...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4 text-amber-300" aria-hidden="true" />
                {tool.actionLabel}
              </>
            )}
          </Button>

          {error && (
            <div role="alert" className="p-3 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-400 text-xs flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          {result ? (
            <Card className="border-border/40 bg-card/60">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-3 bg-secondary/15">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    AI_OUTPUT
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-muted-foreground">
                    {responseSource === 'byok-groq'
                      ? 'Groq BYOK'
                      : responseSource === 'server-groq'
                      ? 'Groq Llama 3.3'
                      : 'Local Heuristic'}
                  </span>
                </div>
                <Button variant="secondary" size="sm" className="h-7 text-xs px-2.5" onClick={() => void handleCopy()}>
                  {copied ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                  {copied ? 'Copied' : 'Copy'}
                </Button>
              </CardHeader>
              <CardContent className="p-6 text-xs sm:text-sm text-muted-foreground">
                <SafeMarkdown content={result} />
              </CardContent>
            </Card>
          ) : (
            <div className="border border-dashed border-border/60 rounded-xl h-[380px] flex flex-col items-center justify-center text-center text-muted-foreground space-y-2 p-6">
              <HelpCircle className="h-8 w-8 text-muted-foreground/30" aria-hidden="true" />
              <p className="text-sm font-semibold text-foreground/80">Ready for Input</p>
              <p className="text-xs max-w-sm">
                Paste your snippet or click Sample on the left, then click &quot;{tool.actionLabel}&quot;.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
