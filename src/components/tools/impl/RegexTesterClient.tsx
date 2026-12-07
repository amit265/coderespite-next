'use client'

import { useState, useMemo, Fragment } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { ShareUrlButton } from '@/components/tools/ShareUrlButton'
import { Terminal, Check, AlertCircle, HelpCircle } from 'lucide-react'

interface MatchEntry {
  text: string
  index: number
  groups: string[]
}

export function RegexTesterClient() {
  const searchParams = useSearchParams()
  const [pattern, setPattern] = useState(
    () => searchParams.get('p') || '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}'
  )
  const [flags, setFlags] = useState(() => searchParams.get('f') || 'g')
  const [testText, setTestText] = useState(
    () =>
      searchParams.get('text') ||
      'Contact support@coderespite.in or dev.team@example.com for API keys!'
  )

  const evaluation = useMemo(() => {
    if (!pattern) {
      return {
        matches: [] as MatchEntry[],
        segments: [{ text: testText, highlighted: false }],
        error: null as string | null,
      }
    }

    try {
      const regex = new RegExp(pattern, flags)
      const matches: MatchEntry[] = []

      if (flags.includes('g')) {
        let match: RegExpExecArray | null
        while ((match = regex.exec(testText)) !== null) {
          matches.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1).map((g) => g ?? ''),
          })
          if (match[0] === '') {
            regex.lastIndex++
          }
          if (matches.length >= 200) break
        }
      } else {
        const match = regex.exec(testText)
        if (match) {
          matches.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1).map((g) => g ?? ''),
          })
        }
      }

      // Build XSS-safe React highlight segments directly without innerHTML
      const segments: Array<{ text: string; highlighted: boolean }> = []
      let cursor = 0
      for (const m of matches) {
        if (m.index > cursor) {
          segments.push({ text: testText.slice(cursor, m.index), highlighted: false })
        }
        if (m.text.length > 0) {
          segments.push({ text: m.text, highlighted: true })
          cursor = m.index + m.text.length
        }
      }
      if (cursor < testText.length) {
        segments.push({ text: testText.slice(cursor), highlighted: false })
      }

      return { matches, segments, error: null as string | null }
    } catch (err) {
      return {
        matches: [] as MatchEntry[],
        segments: [{ text: testText, highlighted: false }],
        error: err instanceof Error ? err.message : 'Invalid regular expression.',
      }
    }
  }, [pattern, flags, testText])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <Card>
          <CardHeader className="py-3 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-semibold flex items-center gap-2 font-mono">
              <Terminal className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              REGEX_CONFIG
            </CardTitle>
            <ShareUrlButton
              toolSlug="regex-tester"
              buildQuery={() => ({ p: pattern, f: flags, text: testText })}
            />
          </CardHeader>
          <CardContent className="p-4 space-y-3.5 text-sm">
            <div className="space-y-1">
              <label htmlFor="regex-pattern" className="text-[10px] font-bold text-muted-foreground uppercase">
                Pattern Expression
              </label>
              <input
                id="regex-pattern"
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="regex-flags" className="text-[10px] font-bold text-muted-foreground uppercase">
                Flags (e.g. g, i, m, s)
              </label>
              <input
                id="regex-flags"
                type="text"
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
                placeholder="g"
                className="w-full h-9 px-3 rounded border border-border bg-card font-mono text-xs outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[190px]">
          <CardHeader className="py-2.5 border-b border-border/40 bg-secondary/15">
            <label htmlFor="regex-test-text" className="text-xs font-semibold flex items-center gap-2 font-mono">
              <Terminal className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              TEST_STRING_INPUT
            </label>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="regex-test-text"
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              placeholder="Enter test strings..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none text-foreground placeholder-muted-foreground/40 leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-7 space-y-4">
        {evaluation.error ? (
          <div role="alert" className="p-3.5 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-mono flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">RegExp Syntax Error:</p>
              <p className="opacity-90">{evaluation.error}</p>
            </div>
          </div>
        ) : (
          <>
            <Card className="border-border/40 bg-card/60">
              <CardHeader className="py-2.5 border-b border-border/40 bg-secondary/15">
                <span className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
                  <HelpCircle className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
                  HIGHLIGHTED_MATCHES
                </span>
              </CardHeader>
              <CardContent className="p-5 font-mono text-xs text-foreground/90 leading-relaxed whitespace-pre-wrap break-words">
                {evaluation.segments.map((seg, i) =>
                  seg.highlighted ? (
                    <mark
                      key={i}
                      className="bg-amber-400/25 text-amber-300 font-semibold px-0.5 rounded border border-amber-400/40"
                    >
                      {seg.text}
                    </mark>
                  ) : (
                    <Fragment key={i}>{seg.text}</Fragment>
                  )
                )}
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/60">
              <CardHeader className="py-2.5 border-b border-border/40 bg-secondary/15">
                <span className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  MATCHES_LIST ({evaluation.matches.length})
                </span>
              </CardHeader>
              <CardContent className="p-4 space-y-2 max-h-[200px] overflow-y-auto font-mono text-xs">
                {evaluation.matches.length > 0 ? (
                  evaluation.matches.map((m, idx) => (
                    <div key={`${m.index}-${idx}`} className="p-2 rounded bg-secondary/20 border border-border/40 flex flex-wrap justify-between gap-2">
                      <span className="text-emerald-700 dark:text-emerald-400">{m.text}</span>
                      <span className="text-muted-foreground text-[11px]">
                        index {m.index}
                        {m.groups.length > 0 ? ` • groups: [${m.groups.join(', ')}]` : ''}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-2">No matching substrings found.</p>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
