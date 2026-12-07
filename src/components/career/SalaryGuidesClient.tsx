'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Calculator, TrendingUp } from 'lucide-react'

type TrackFilter = 'All' | 'Frontend' | 'Full-Stack' | 'Systems' | 'AI / ML'
type RegionKey = 'us' | 'india' | 'europe'

interface SalaryBand {
  role: string
  track: Exclude<TrackFilter, 'All'>
  demand: string
  keySkills: string[]
  bands: Record<RegionKey, { mid: string; senior: string; staff: string }>
}

const SALARY_DATA: SalaryBand[] = [
  {
    role: 'Frontend Architect / Next.js Specialist',
    track: 'Frontend',
    demand: 'High (Design Systems + Core Web Vitals)',
    keySkills: ['React 19', 'TypeScript', 'Next.js App Router', 'Accessibility', 'CWV'],
    bands: {
      us: { mid: '$125k - $155k', senior: '$160k - $205k', staff: '$210k - $265k' },
      india: { mid: '₹18L - ₹28L', senior: '₹30L - ₹48L', staff: '₹52L - ₹80L' },
      europe: { mid: '€65k - €85k', senior: '€88k - €120k', staff: '€125k - €160k' },
    },
  },
  {
    role: 'Full-Stack TypeScript Engineer',
    track: 'Full-Stack',
    demand: 'Very High (SaaS & AI Products)',
    keySkills: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    bands: {
      us: { mid: '$130k - $165k', senior: '$165k - $215k', staff: '$220k - $280k' },
      india: { mid: '₹18L - ₹30L', senior: '₹32L - ₹52L', staff: '₹55L - ₹85L' },
      europe: { mid: '€68k - €90k', senior: '€92k - €128k', staff: '€130k - €170k' },
    },
  },
  {
    role: 'Distributed Systems & Backend Engineer',
    track: 'Systems',
    demand: 'High (High-Throughput APIs & Storage)',
    keySkills: ['Go / Node.js', 'PostgreSQL', 'Kafka / Queues', 'Kubernetes', 'Observability'],
    bands: {
      us: { mid: '$140k - $175k', senior: '$180k - $235k', staff: '$240k - $320k' },
      india: { mid: '₹22L - ₹34L', senior: '₹36L - ₹58L', staff: '₹62L - ₹95L' },
      europe: { mid: '€72k - €96k', senior: '€98k - €138k', staff: '€140k - €185k' },
    },
  },
  {
    role: 'Platform / DevOps Reliability Engineer',
    track: 'Systems',
    demand: 'Steady High (Cloud Cost + CI/CD)',
    keySkills: ['Docker', 'Terraform', 'AWS / GCP', 'Security', 'CI/CD'],
    bands: {
      us: { mid: '$130k - $165k', senior: '$170k - $220k', staff: '$225k - $285k' },
      india: { mid: '₹18L - ₹29L', senior: '₹32L - ₹50L', staff: '₹54L - ₹82L' },
      europe: { mid: '€68k - €92k', senior: '€95k - €130k', staff: '€135k - €172k' },
    },
  },
  {
    role: 'Applied AI Engineer (LLMs & RAG)',
    track: 'AI / ML',
    demand: 'Surging (Production Agents & Evals)',
    keySkills: ['Prompt Evals', 'TypeScript / Python', 'Vector Search', 'Latency Tuning', 'Guardrails'],
    bands: {
      us: { mid: '$145k - $185k', senior: '$190k - $250k', staff: '$260k - $360k+' },
      india: { mid: '₹24L - ₹38L', senior: '₹40L - ₹65L', staff: '₹68L - ₹1.1Cr' },
      europe: { mid: '€75k - €102k', senior: '€105k - €148k', staff: '€150k - €205k' },
    },
  },
]

const TRACKS: TrackFilter[] = ['All', 'Frontend', 'Full-Stack', 'Systems', 'AI / ML']
const REGIONS: { key: RegionKey; label: string }[] = [
  { key: 'us', label: 'US / Global Remote' },
  { key: 'india', label: 'India (Tier-1 Tech)' },
  { key: 'europe', label: 'Europe (EU / UK)' },
]

export function SalaryGuidesClient() {
  const [track, setTrack] = useState<TrackFilter>('All')
  const [region, setRegion] = useState<RegionKey>('us')

  const rows = useMemo(
    () => SALARY_DATA.filter((item) => track === 'All' || item.track === track),
    [track]
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Engineering track filter">
          {TRACKS.map((t) => (
            <Button
              key={t}
              type="button"
              variant={track === t ? 'primary' : 'outline'}
              size="sm"
              className="h-8 text-xs"
              onClick={() => setTrack(t)}
            >
              {t}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Compensation region">
          {REGIONS.map((r) => (
            <Button
              key={r.key}
              type="button"
              variant={region === r.key ? 'secondary' : 'ghost'}
              size="sm"
              className="h-8 text-xs"
              onClick={() => setRegion(r.key)}
            >
              {r.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {rows.map((item) => {
          const band = item.bands[region]
          return (
            <Card key={item.role} className="border-border/60 flex flex-col justify-between">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                  <span className="text-primary uppercase tracking-wider">{item.track}</span>
                  <span className="inline-flex items-center gap-1 text-emerald-500">
                    <TrendingUp className="h-3 w-3" aria-hidden="true" />
                    {item.demand}
                  </span>
                </div>
                <CardTitle className="text-lg font-bold pt-1">{item.role}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center bg-secondary/25 rounded-lg p-3 border border-border/40">
                  <div>
                    <div className="text-[11px] text-muted-foreground">Mid-Level</div>
                    <div className="text-xs sm:text-sm font-bold text-foreground mt-0.5">{band.mid}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-muted-foreground">Senior</div>
                    <div className="text-xs sm:text-sm font-bold text-primary mt-0.5">{band.senior}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-muted-foreground">Staff / Lead</div>
                    <div className="text-xs sm:text-sm font-bold text-emerald-500 mt-0.5">{band.staff}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.keySkills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2 py-0.5 rounded bg-secondary/60 text-muted-foreground font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="p-5 bg-primary/5 border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-semibold flex items-center gap-2">
            <Calculator className="h-4 w-4 text-primary" aria-hidden="true" />
            Model Taxes, Equity Growth & SIP Savings
          </div>
          <p className="text-xs text-muted-foreground">
            Run compound interest, EMI, and investment projections in our integrated Finance Calculator Hub.
          </p>
        </div>
        <Link href="/finance-calculator-hub">
          <Button size="sm" className="gap-1.5 shrink-0">
            Open Finance Calculators
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </Link>
      </Card>
    </div>
  )
}
