'use client'

import { useState, useMemo } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Code, Eye, Trash2 } from 'lucide-react'

const DEFAULT_HTML = `<div class="box">\n  <h1>Live HTML & CSS Preview</h1>\n  <p>Edit markup or CSS on the left to inspect updates immediately.</p>\n</div>`
const DEFAULT_CSS = `.box {\n  padding: 24px;\n  background: #f4f4f5;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n  color: #18181b;\n}`

export function HtmlPreviewClient() {
  const [html, setHtml] = useState(DEFAULT_HTML)
  const [css, setCss] = useState(DEFAULT_CSS)

  const srcDoc = useMemo(
    () => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`,
    [html, css]
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
      <div className="space-y-4">
        <Card className="flex flex-col h-[220px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2 bg-secondary/15">
            <label htmlFor="html-editor" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <Code className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              HTML_MARKUP
            </label>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 text-[10px] px-2 text-destructive"
              onClick={() => {
                setHtml('')
                setCss('')
              }}
            >
              <Trash2 className="mr-1 h-3 w-3" aria-hidden="true" />
              Clear
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="html-editor"
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col h-[220px]">
          <CardHeader className="py-2 border-b border-border/40 bg-secondary/15">
            <label htmlFor="css-editor" className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <Code className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
              CSS_STYLES
            </label>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="css-editor"
              value={css}
              onChange={(e) => setCss(e.target.value)}
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>
      </div>

      <Card className="flex flex-col h-[456px]">
        <CardHeader className="py-2.5 border-b border-border/40 bg-secondary/15">
          <span className="text-xs font-semibold flex items-center gap-1.5 font-mono">
            <Eye className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            SANDBOXED_PREVIEW
          </span>
        </CardHeader>
        <CardContent className="flex-1 p-0 bg-white">
          <iframe
            srcDoc={srcDoc}
            title="Live HTML and CSS Sandbox Preview"
            sandbox=""
            className="w-full h-full border-0 bg-white"
          />
        </CardContent>
      </Card>
    </div>
  )
}
