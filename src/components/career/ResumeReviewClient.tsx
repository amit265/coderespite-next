'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SafeMarkdown } from '@/components/ui/SafeMarkdown'
import { ArrowRight, CheckCircle2, FileText, Sparkles } from 'lucide-react'

const STRONG_ACTION_VERBS = [
  'architected',
  'automated',
  'built',
  'cut',
  'decreased',
  'delivered',
  'designed',
  'eliminated',
  'engineered',
  'implemented',
  'improved',
  'increased',
  'launched',
  'led',
  'migrated',
  'optimized',
  'reduced',
  'refactored',
  'scaled',
  'shipped',
]

const SAMPLE_RESUME = `EXPERIENCE
Senior Frontend Engineer — FinTech Cloud (2023 - Present)
- Architected Next.js App Router storefront serving 1.2M monthly visits, improving LCP by 42% (from 3.4s to 1.9s).
- Built shared TypeScript design system across 4 React apps, reducing UI duplicate code by 35%.
- Implemented Redis rate limiting and PostgreSQL indexing on checkout endpoints.

PROJECTS
CodeRespite Platform — Open Source Developer Workbench
- Engineered 25+ local-first utilities including JWT decoder, Regex tester, and Diff checker.

SKILLS
TypeScript, React, Next.js, Node.js, PostgreSQL, Redis, Docker, Tailwind CSS`

const SAMPLE_JD = `Senior Full-Stack Engineer
Requirements: TypeScript, React, Next.js, Node.js, PostgreSQL, Docker, Redis, REST API, CI/CD, Performance Optimization, Core Web Vitals`

export function ResumeReviewClient() {
  const [resume, setResume] = useState(SAMPLE_RESUME)
  const [keywordsInput, setKeywordsInput] = useState(SAMPLE_JD)

  const analysis = useMemo(() => {
    const cleanResume = resume.trim()
    const lowerResume = cleanResume.toLowerCase()

    const stopwords = new Set([
      'and',
      'the',
      'for',
      'with',
      'from',
      'requirements',
      'senior',
      'engineer',
      'experience',
      'strong',
      'skills',
    ])

    const targetKeywords = Array.from(
      new Set(
        keywordsInput
          .split(/[,;\n/|]+/)
          .map((token) => token.trim())
          .flatMap((chunk) => (chunk.split(/\s+/).length > 3 ? chunk.split(/\s+/) : [chunk]))
          .map((t) => t.replace(/[^a-zA-Z0-9.+#/-]/g, '').trim())
          .filter((t) => t.length >= 2 && !stopwords.has(t.toLowerCase()))
      )
    ).slice(0, 24)

    const matchedKeywords = targetKeywords.filter((kw) => lowerResume.includes(kw.toLowerCase()))
    const missingKeywords = targetKeywords.filter((kw) => !lowerResume.includes(kw.toLowerCase()))

    const matchedVerbs = STRONG_ACTION_VERBS.filter((verb) =>
      new RegExp(`\\b${verb}\\b`, 'i').test(cleanResume)
    )

    const metricsMatches = cleanResume.match(/\b\d+(\.\d+)?(%|x|ms|s|k|m|\+|gb|mb|reqs?\/s)\b/gi) ?? []
    const sectionsPresent = ['experience', 'projects', 'skills', 'education'].filter((sec) =>
      lowerResume.includes(sec)
    )

    const keywordScore =
      targetKeywords.length > 0 ? Math.round((matchedKeywords.length / targetKeywords.length) * 50) : 40
    const metricsScore = Math.min(25, metricsMatches.length * 7)
    const verbScore = Math.min(15, matchedVerbs.length * 3)
    const sectionScore = Math.min(10, sectionsPresent.length * 2.5)
    const overallScore = Math.min(100, Math.round(keywordScore + metricsScore + verbScore + sectionScore))

    const reportLines = [
      `## ATS Readiness Score: **${overallScore}/100**`,
      '',
      `- **Keyword Match:** ${matchedKeywords.length}/${targetKeywords.length} targeted terms found`,
      `- **Quantified Metrics Detected:** ${metricsMatches.length} (${metricsMatches.slice(0, 6).join(', ') || 'None yet — add %, ms, latency, or user scale'})`,
      `- **Action Verbs Used:** ${matchedVerbs.length} (${matchedVerbs.slice(0, 8).join(', ') || 'Add strong verbs like architected, reduced, scaled'})`,
      `- **Sections Detected:** ${sectionsPresent.join(', ') || 'Missing clear Experience / Projects / Skills headings'}`,
      '',
      '### Matched Keywords',
      matchedKeywords.length ? matchedKeywords.map((k) => `\`${k}\``).join(', ') : '_None matched yet._',
      '',
      '### Missing Keywords to Weave Into Experience Bullets',
      missingKeywords.length
        ? missingKeywords.map((k) => `- Add proof of **${k}** in a concrete project or role bullet`).join('\n')
        : '- Great keyword coverage against this target description.',
      '',
      '### Bullet Formula Recommendation',
      'Use **Action Verb + Technical System + Measurable Outcome** (e.g., *"Reduced API p95 latency by 38% (from 410ms to 254ms) by adding composite PostgreSQL indexes and Redis caching"*).',
    ]

    return {
      overallScore,
      matchedCount: matchedKeywords.length,
      totalKeywords: targetKeywords.length,
      metricsCount: metricsMatches.length,
      verbsCount: matchedVerbs.length,
      markdown: reportLines.join('\n'),
    }
  }, [resume, keywordsInput])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-primary">{analysis.overallScore}/100</div>
          <div className="text-xs text-muted-foreground mt-0.5">ATS Score</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-emerald-500">
            {analysis.matchedCount}/{analysis.totalKeywords}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">Keyword Matches</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-foreground">{analysis.metricsCount}</div>
          <div className="text-xs text-muted-foreground mt-0.5">Quantified Metrics</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-foreground">{analysis.verbsCount}</div>
          <div className="text-xs text-muted-foreground mt-0.5">Action Verbs</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4">
          <Card>
            <CardHeader className="border-b border-border/50 pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                Resume Text
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="ats-resume" className="text-xs font-medium text-muted-foreground">
                  Paste Plain-Text Resume Bullets
                </label>
                <textarea
                  id="ats-resume"
                  rows={10}
                  value={resume}
                  onChange={(e) => setResume(e.target.value)}
                  className="w-full p-3 rounded-lg border border-border bg-background font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="ats-jd" className="text-xs font-medium text-muted-foreground">
                  Target Job Description or Required Skills
                </label>
                <textarea
                  id="ats-jd"
                  rows={4}
                  value={keywordsInput}
                  onChange={(e) => setKeywordsInput(e.target.value)}
                  className="w-full p-3 rounded-lg border border-border bg-background font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                Live Audit Breakdown
              </CardTitle>
              <Link href="/ai/resume-builder">
                <Button variant="secondary" size="sm" className="h-7 text-xs gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  AI Bullet Rewrite
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="p-5 text-sm">
              <SafeMarkdown content={analysis.markdown} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
