'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SafeMarkdown } from '@/components/ui/SafeMarkdown'
import { analytics } from '@/lib/analytics'
import { Check, Copy, Download, Eye, FileCode, Settings2, User } from 'lucide-react'

function useCopyAndDownload(content: string, filename: string, templateSlug: string) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      analytics.trackEvent('template_copied', { template: templateSlug })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
    analytics.trackEvent('template_downloaded', { template: templateSlug })
  }

  return { copied, handleCopy, handleDownload }
}

export function StaticTemplateViewer({
  slug,
  filename,
  content,
}: {
  slug: string
  filename: string
  content: string
}) {
  const { copied, handleCopy, handleDownload } = useCopyAndDownload(content, filename, slug)

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-3 bg-secondary/20">
        <span className="text-xs font-semibold text-foreground flex items-center gap-2 font-mono">
          <FileCode className="h-4 w-4 text-primary" aria-hidden="true" />
          {filename}
        </span>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="h-7 text-xs px-2.5"
            onClick={handleDownload}
          >
            <Download className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
            Download
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="h-7 text-xs px-2.5"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
            )}
            {copied ? 'Copied' : 'Copy Template'}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0 bg-slate-950">
        <pre className="p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto max-h-[520px]">
          <code>{content}</code>
        </pre>
      </CardContent>
    </Card>
  )
}

export function GitHubProfileBuilderClient() {
  const [name, setName] = useState('Amit Kumar')
  const [role, setRole] = useState('Full-Stack Developer & Open Source Builder')
  const [bio, setBio] = useState(
    'Building fast developer utilities, accessible React applications, and scalable TypeScript APIs.'
  )
  const [stack, setStack] = useState('TypeScript, React, Next.js, Node.js, PostgreSQL, Docker')
  const [github, setGithub] = useState('amitdev')
  const [website, setWebsite] = useState('https://coderespite.in')
  const [includeStats, setIncludeStats] = useState(true)
  const [previewMode, setPreviewMode] = useState<'markdown' | 'rendered'>('markdown')

  const markdown = useMemo(() => {
    const cleanStack = stack
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const badgesLine = cleanStack
      .map(
        (tech) =>
          `![${tech}](https://img.shields.io/badge/-${encodeURIComponent(tech)}-0f172a?style=flat-square)`
      )
      .join(' ')

    const stackBullets = cleanStack.map((tech) => `- ${tech}`).join('\n')
    const handle = github.trim().replace(/^@/, '') || 'developer'

    const lines = [
      `# Hi there, I'm ${name.trim() || 'Developer'} 👋`,
      '',
      `### ${role.trim() || 'Software Engineer'}`,
      '',
      bio.trim(),
      '',
      '## Core Tech Stack',
      '',
      badgesLine || '- TypeScript',
      '',
      stackBullets,
      '',
      '## Connect With Me',
      '',
      `- GitHub: [@${handle}](https://github.com/${handle})`,
      website.trim() ? `- Portfolio & Tools: [${website.trim()}](${website.trim()})` : '',
    ].filter(Boolean)

    if (includeStats) {
      lines.push(
        '',
        '## GitHub Activity',
        '',
        `![${handle} GitHub stats](https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(
          handle
        )}&show_icons=true&theme=tokyonight)`
      )
    }

    return lines.join('\n')
  }, [name, role, bio, stack, github, website, includeStats])

  const { copied, handleCopy, handleDownload } = useCopyAndDownload(
    markdown,
    'README.md',
    'github-profile'
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <Card className="lg:col-span-5">
        <CardHeader className="border-b border-border/50 pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <User className="h-4 w-4 text-primary" aria-hidden="true" />
            Profile Details
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-3.5 text-sm">
          <div className="space-y-1">
            <label htmlFor="gh-name" className="text-xs font-medium text-muted-foreground">
              Display Name
            </label>
            <input
              id="gh-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="gh-role" className="text-xs font-medium text-muted-foreground">
              Headline / Role
            </label>
            <input
              id="gh-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="gh-bio" className="text-xs font-medium text-muted-foreground">
              Short Bio
            </label>
            <textarea
              id="gh-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="gh-stack" className="text-xs font-medium text-muted-foreground">
              Tech Stack (comma-separated)
            </label>
            <input
              id="gh-stack"
              type="text"
              value={stack}
              onChange={(e) => setStack(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="gh-handle" className="text-xs font-medium text-muted-foreground">
                GitHub Username
              </label>
              <input
                id="gh-handle"
                type="text"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="gh-web" className="text-xs font-medium text-muted-foreground">
                Website URL
              </label>
              <input
                id="gh-web"
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={includeStats}
              onChange={(e) => setIncludeStats(e.target.checked)}
              className="rounded border-border"
            />
            Include GitHub Stats card snippet
          </label>
        </CardContent>
      </Card>

      <Card className="lg:col-span-7 overflow-hidden">
        <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-2 border-b border-border/50 py-2.5 bg-secondary/20">
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant={previewMode === 'markdown' ? 'primary' : 'ghost'}
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={() => setPreviewMode('markdown')}
            >
              <FileCode className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Markdown
            </Button>
            <Button
              type="button"
              variant={previewMode === 'rendered' ? 'primary' : 'ghost'}
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={() => setPreviewMode('rendered')}
            >
              <Eye className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Preview
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={handleDownload}
            >
              <Download className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              README.md
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={handleCopy}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              )}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </CardHeader>
        <CardContent className={previewMode === 'markdown' ? 'p-0 bg-slate-950' : 'p-5 text-sm'}>
          {previewMode === 'markdown' ? (
            <pre className="p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-[520px]">
              <code>{markdown}</code>
            </pre>
          ) : (
            <SafeMarkdown content={markdown} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function PortfolioTemplateBuilderClient() {
  const [title, setTitle] = useState('Developer Portfolio')
  const [author, setAuthor] = useState('Alex Rivera')
  const [theme, setTheme] = useState<'minimal-dark' | 'editorial-light' | 'terminal'>('minimal-dark')
  const [accentHex, setAccentHex] = useState('#3b82f6')
  const [sections, setSections] = useState('Hero, Featured Projects, Tech Stack, Engineering Notes, Contact')
  const [githubUrl, setGithubUrl] = useState('https://github.com/username')

  const jsonOutput = useMemo(() => {
    const manifest = {
      siteTitle: title.trim() || 'Developer Portfolio',
      author: author.trim() || 'Developer',
      theme: {
        preset: theme,
        accentColor: accentHex,
        supportsDarkMode: true,
      },
      navigationSections: sections
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((name) => ({
          id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          label: name,
          enabled: true,
        })),
      socials: {
        github: githubUrl.trim(),
      },
      seo: {
        generateSitemap: true,
        structuredDataType: 'Person',
      },
    }
    return JSON.stringify(manifest, null, 2)
  }, [title, author, theme, accentHex, sections, githubUrl])

  const { copied, handleCopy, handleDownload } = useCopyAndDownload(
    jsonOutput,
    'portfolio.config.json',
    'portfolio'
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <Card className="lg:col-span-5">
        <CardHeader className="border-b border-border/50 pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Settings2 className="h-4 w-4 text-primary" aria-hidden="true" />
            Portfolio Manifest Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-3.5 text-sm">
          <div className="space-y-1">
            <label htmlFor="pf-title" className="text-xs font-medium text-muted-foreground">
              Site Title
            </label>
            <input
              id="pf-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="pf-author" className="text-xs font-medium text-muted-foreground">
              Author Name
            </label>
            <input
              id="pf-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="pf-theme" className="text-xs font-medium text-muted-foreground">
                Theme Preset
              </label>
              <select
                id="pf-theme"
                value={theme}
                onChange={(e) =>
                  setTheme(e.target.value as 'minimal-dark' | 'editorial-light' | 'terminal')
                }
                className="w-full h-9 px-2.5 rounded-lg border border-border bg-background text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="minimal-dark">minimal-dark</option>
                <option value="editorial-light">editorial-light</option>
                <option value="terminal">terminal</option>
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="pf-accent" className="text-xs font-medium text-muted-foreground">
                Accent Hex
              </label>
              <input
                id="pf-accent"
                type="text"
                value={accentHex}
                onChange={(e) => setAccentHex(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label htmlFor="pf-sections" className="text-xs font-medium text-muted-foreground">
              Sections (comma-separated)
            </label>
            <input
              id="pf-sections"
              type="text"
              value={sections}
              onChange={(e) => setSections(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-border bg-background text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="pf-github" className="text-xs font-medium text-muted-foreground">
              GitHub URL
            </label>
            <input
              id="pf-github"
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-7 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-2.5 bg-secondary/20">
          <span className="text-xs font-semibold text-foreground flex items-center gap-1.5 font-mono">
            <FileCode className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            portfolio.config.json
          </span>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={handleDownload}
            >
              <Download className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Download
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={handleCopy}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              )}
              {copied ? 'Copied' : 'Copy JSON'}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0 bg-slate-950">
          <pre className="p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto max-h-[480px]">
            <code>{jsonOutput}</code>
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}

export function ApiDocsTemplateBuilderClient() {
  const [route, setRoute] = useState('/api/v1/projects/{id}')
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'>('GET')
  const [summary, setSummary] = useState('Fetch metadata, stack tags, and deployment links for a project.')
  const [authHeader, setAuthHeader] = useState('Bearer <JWT_TOKEN>')
  const [responseJson, setResponseJson] = useState(
    '{\n  "id": "proj_104",\n  "title": "CodeRespite Platform",\n  "status": "active"\n}'
  )
  const [previewMode, setPreviewMode] = useState<'markdown' | 'rendered'>('markdown')

  const docMarkdown = useMemo(() => {
    const cleanRoute = route.trim() || '/api/v1/resource'
    const curlSnippet =
      method === 'GET' || method === 'DELETE'
        ? `curl -X ${method} "https://api.example.com${cleanRoute}" \\\n  -H "Authorization: ${authHeader}"`
        : `curl -X ${method} "https://api.example.com${cleanRoute}" \\\n  -H "Authorization: ${authHeader}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"example": true}'`

    return [
      `## \`${method} ${cleanRoute}\``,
      '',
      summary.trim(),
      '',
      '### Request Headers',
      '',
      `- \`Authorization\`: \`${authHeader}\` (required)`,
      '- `Accept`: `application/json`',
      '',
      '### Example cURL Request',
      '',
      '```bash',
      curlSnippet,
      '```',
      '',
      '### Success Response (`200 OK`)',
      '',
      '```json',
      responseJson.trim(),
      '```',
      '',
      '### Error Responses',
      '',
      '- `400 Bad Request` — Invalid path parameter or malformed JSON payload',
      '- `401 Unauthorized` — Missing or expired authentication token',
      '- `404 Not Found` — Requested resource identifier does not exist',
    ].join('\n')
  }, [route, method, summary, authHeader, responseJson])

  const { copied, handleCopy, handleDownload } = useCopyAndDownload(
    docMarkdown,
    'API_ENDPOINT.md',
    'api-docs'
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <Card className="lg:col-span-5">
        <CardHeader className="border-b border-border/50 pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <FileCode className="h-4 w-4 text-primary" aria-hidden="true" />
            Endpoint Specification
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-3.5 text-sm">
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label htmlFor="api-method" className="text-xs font-medium text-muted-foreground">
                Method
              </label>
              <select
                id="api-method"
                value={method}
                onChange={(e) =>
                  setMethod(e.target.value as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE')
                }
                className="w-full h-9 px-2.5 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="PATCH">PATCH</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
            <div className="col-span-2 space-y-1">
              <label htmlFor="api-route" className="text-xs font-medium text-muted-foreground">
                Endpoint Path
              </label>
              <input
                id="api-route"
                type="text"
                value={route}
                onChange={(e) => setRoute(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="api-summary" className="text-xs font-medium text-muted-foreground">
              Summary
            </label>
            <textarea
              id="api-summary"
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="api-auth" className="text-xs font-medium text-muted-foreground">
              Authorization Header Format
            </label>
            <input
              id="api-auth"
              type="text"
              value={authHeader}
              onChange={(e) => setAuthHeader(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="api-res" className="text-xs font-medium text-muted-foreground">
              Sample 200 JSON Payload
            </label>
            <textarea
              id="api-res"
              rows={5}
              value={responseJson}
              onChange={(e) => setResponseJson(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-border bg-background font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-7 overflow-hidden">
        <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-2 border-b border-border/50 py-2.5 bg-secondary/20">
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant={previewMode === 'markdown' ? 'primary' : 'ghost'}
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={() => setPreviewMode('markdown')}
            >
              <FileCode className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Markdown
            </Button>
            <Button
              type="button"
              variant={previewMode === 'rendered' ? 'primary' : 'ghost'}
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={() => setPreviewMode('rendered')}
            >
              <Eye className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Preview
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={handleDownload}
            >
              <Download className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              API_ENDPOINT.md
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={handleCopy}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 mr-1 text-emerald-500" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              )}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </CardHeader>
        <CardContent className={previewMode === 'markdown' ? 'p-0 bg-slate-950' : 'p-5 text-sm'}>
          {previewMode === 'markdown' ? (
            <pre className="p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-[520px]">
              <code>{docMarkdown}</code>
            </pre>
          ) : (
            <SafeMarkdown content={docMarkdown} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
