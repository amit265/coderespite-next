'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SafeMarkdown } from '@/components/ui/SafeMarkdown'
import { FileText, Eye, Trash2, Copy, Check } from 'lucide-react'

const SAMPLE_MD = `# CodeRespite Markdown Preview

Write **GitHub-flavored** Markdown with *instant* XSS-safe rendering.

## Features
- Zero \`innerHTML\` injection risks
- Fenced code block highlighting
- Safe link validation ([CodeRespite](https://coderespite.in))

\`\`\`typescript
export function greet(name: string): string {
  return \`Hello, \${name}!\`;
}
\`\`\`

> Tip: Preview README files here before committing.`

export function MarkdownPreviewClient() {
  const [markdown, setMarkdown] = useState(SAMPLE_MD)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
      <Card className="flex flex-col h-[480px]">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
          <label htmlFor="md-input" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
            <FileText className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
            MARKDOWN_SOURCE
          </label>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setMarkdown(SAMPLE_MD)}>
              Sample
            </Button>
            <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 text-destructive" onClick={() => setMarkdown('')}>
              <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
              Clear
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-0">
          <textarea
            id="md-input"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Write Markdown here..."
            className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
            spellCheck={false}
          />
        </CardContent>
      </Card>

      <Card className="flex flex-col h-[480px]">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
          <span className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
            <Eye className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            LIVE_RENDERED_PREVIEW
          </span>
          {markdown && (
            <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2.5" onClick={() => void handleCopy()}>
              {copied ? <Check className="mr-1 h-3 w-3 text-emerald-500" /> : <Copy className="mr-1 h-3 w-3" />}
              {copied ? 'Copied' : 'Copy MD'}
            </Button>
          )}
        </CardHeader>
        <CardContent className="flex-1 p-5 overflow-y-auto text-sm text-muted-foreground">
          {markdown.trim() ? (
            <SafeMarkdown content={markdown} />
          ) : (
            <p className="text-xs text-muted-foreground/60 italic">Preview renders here as you type...</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
