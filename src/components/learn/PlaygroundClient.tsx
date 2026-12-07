'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Eye, RotateCcw } from 'lucide-react'

interface SandboxPreset {
  id: string
  label: string
  html: string
  css: string
  js: string
}

const PRESETS: SandboxPreset[] = [
  {
    id: 'counter',
    label: 'Interactive Counter',
    html: `<main class="panel">
  <span class="tag">CodeRespite Sandbox</span>
  <h1>Interactive Counter</h1>
  <p>Edit HTML, CSS, or JavaScript on the left to inspect live output.</p>
  <div class="row">
    <button id="dec" type="button">-1</button>
    <output id="val">0</output>
    <button id="inc" type="button">+1</button>
  </div>
</main>`,
    css: `:root { color-scheme: dark; font-family: system-ui, sans-serif; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #09090b; color: #f4f4f5; }
.panel { max-width: 420px; padding: 28px; border-radius: 16px; border: 1px solid #27272a; background: #18181b; text-align: center; }
.tag { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #38bdf8; font-weight: 700; }
h1 { margin: 10px 0 8px; font-size: 1.4rem; }
p { margin: 0 0 20px; font-size: 0.875rem; color: #a1a1aa; line-height: 1.5; }
.row { display: inline-flex; align-items: center; gap: 16px; }
button { padding: 8px 16px; border-radius: 8px; border: 1px solid #3f3f46; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; }
output { min-width: 40px; font-size: 1.25rem; font-weight: 700; font-family: ui-monospace, monospace; }`,
    js: `let count = 0;
const out = document.getElementById('val');
document.getElementById('inc').addEventListener('click', () => {
  count += 1;
  out.textContent = String(count);
});
document.getElementById('dec').addEventListener('click', () => {
  count -= 1;
  out.textContent = String(count);
});`,
  },
  {
    id: 'container-query',
    label: 'CSS Grid Card',
    html: `<section class="grid">
  <article class="card">
    <h2>Edge Cache Hit</h2>
    <p>p95 Latency: <strong>14ms</strong></p>
  </article>
  <article class="card">
    <h2>Worker Queue</h2>
    <p>Throughput: <strong>4.2k msg/s</strong></p>
  </article>
  <article class="card">
    <h2>PostgreSQL Read</h2>
    <p>Pool Utilization: <strong>32%</strong></p>
  </article>
</section>`,
    css: `:root { color-scheme: dark; font-family: system-ui, sans-serif; }
body { margin: 0; padding: 24px; background: #020617; color: #e2e8f0; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }
.card { padding: 18px; border-radius: 12px; border: 1px solid #1e293b; background: #0f172a; }
.card h2 { margin: 0 0 8px; font-size: 0.95rem; color: #38bdf8; }
.card p { margin: 0; font-size: 0.85rem; color: #94a3b8; }
strong { color: #f8fafc; }`,
    js: `console.info('Rendered telemetry cards');`,
  },
]

export function PlaygroundClient() {
  const [presetId, setPresetId] = useState(PRESETS[0].id)
  const [html, setHtml] = useState(PRESETS[0].html)
  const [css, setCss] = useState(PRESETS[0].css)
  const [js, setJs] = useState(PRESETS[0].js)
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html')

  const loadPreset = (preset: SandboxPreset) => {
    setPresetId(preset.id)
    setHtml(preset.html)
    setCss(preset.css)
    setJs(preset.js)
  }

  const srcDoc = useMemo(() => {
    const safeJs = js.replace(/<\/script>/gi, '<\\/script>')
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>${css}</style>
</head>
<body>
${html}
<script>${safeJs}</script>
</body>
</html>`
  }, [html, css, js])

  const activeValue = activeTab === 'html' ? html : activeTab === 'css' ? css : js
  const handleCodeChange = (val: string) => {
    if (activeTab === 'html') setHtml(val)
    else if (activeTab === 'css') setCss(val)
    else setJs(val)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sandbox presets">
          {PRESETS.map((p) => (
            <Button
              key={p.id}
              type="button"
              variant={presetId === p.id ? 'primary' : 'outline'}
              size="sm"
              className="h-8 text-xs"
              onClick={() => loadPreset(p)}
            >
              {p.label}
            </Button>
          ))}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 text-xs gap-1"
          onClick={() => loadPreset(PRESETS.find((p) => p.id === presetId) ?? PRESETS[0])}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Active Preset
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-6 overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center gap-1.5 py-2.5 border-b border-border/50 bg-secondary/20">
            {(['html', 'css', 'js'] as const).map((tab) => (
              <Button
                key={tab}
                type="button"
                variant={activeTab === tab ? 'secondary' : 'ghost'}
                size="sm"
                className="h-7 px-3 text-xs font-mono uppercase"
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'html' ? 'index.html' : tab === 'css' ? 'styles.css' : 'app.js'}
              </Button>
            ))}
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <label htmlFor="playground-editor" className="visually-hidden">
              {activeTab.toUpperCase()} editor
            </label>
            <textarea
              id="playground-editor"
              value={activeValue}
              onChange={(e) => handleCodeChange(e.target.value)}
              spellCheck={false}
              className="w-full h-[380px] p-4 bg-slate-950 text-emerald-300 font-mono text-xs leading-relaxed focus:outline-none resize-none"
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-6 overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between py-2.5 border-b border-border/50 bg-secondary/20">
            <span className="text-xs font-semibold flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              Sandboxed Preview (`allow-scripts`)
            </span>
            <span className="text-[11px] font-mono text-muted-foreground">Isolated Origin</span>
          </CardHeader>
          <CardContent className="p-0 flex-1 bg-slate-950">
            <iframe
              srcDoc={srcDoc}
              sandbox="allow-scripts"
              title="Live HTML CSS and JavaScript Sandbox Preview"
              className="w-full h-[380px] border-0"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
