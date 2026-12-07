'use client'

import { useMemo, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { ArrowRight, CheckCircle2, RotateCcw, Smartphone, Trophy, XCircle } from 'lucide-react'

type QuizCategory = 'All' | 'React & Next.js' | 'TypeScript' | 'System Design' | 'Security'

interface QuizQuestion {
  id: string
  category: Exclude<QuizCategory, 'All'>
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'react-rsc',
    category: 'React & Next.js',
    question: 'Which statement accurately describes React Server Components in Next.js App Router?',
    options: [
      'They include useState and run inside the browser bundle',
      'They render on the server and ship zero component JavaScript to the client bundle',
      'They replace Server Actions for all click handlers',
      'They cannot render Client Components as children',
    ],
    correctIndex: 1,
    explanation:
      'Server Components run exclusively on the server, keeping dependencies like markdown parsers and DB queries out of browser JS bundles.',
  },
  {
    id: 'react-hydration',
    category: 'React & Next.js',
    question: 'What is the clean React 19 pattern for subscribing to external stores like localStorage without triggering hydration warnings?',
    options: [
      'Calling setState synchronously inside useEffect',
      'Reading localStorage directly inside JSX',
      'Using useSyncExternalStore with a dedicated getServerSnapshot',
      'Disabling SSR across the entire root layout',
    ],
    correctIndex: 2,
    explanation:
      'useSyncExternalStore accepts an explicit server snapshot to match SSR markup cleanly while syncing to browser snapshots on mount.',
  },
  {
    id: 'next-metadata',
    category: 'React & Next.js',
    question: 'Why should metadata and canonical tags be exported from Server Components rather than mutated in client components?',
    options: [
      'Search crawlers receive canonical URLs, Open Graph tags, and JSON-LD in the initial HTML document',
      'Client components cannot access window.location',
      'Next.js forbids Head tags anywhere else',
      'Metadata objects require SQL connections',
    ],
    correctIndex: 0,
    explanation:
      'Initial SSR HTML guarantees search engines and social scrapers read accurate titles, descriptions, and structured data without waiting for JS execution.',
  },
  {
    id: 'ts-unknown',
    category: 'TypeScript',
    question: 'Which TypeScript type forces explicit runtime narrowing before accessing object properties?',
    options: ['any', 'object', 'unknown', 'never'],
    correctIndex: 2,
    explanation:
      'unknown accepts any value safely while requiring typeof checks, instanceof, or type guards before operations.',
  },
  {
    id: 'ts-unions',
    category: 'TypeScript',
    question: 'What TypeScript feature guarantees exhaustive handling of every branch in a discriminated union switch statement?',
    options: [
      'Assigning the default branch variable to never',
      'Using @ts-ignore on the switch block',
      'Marking properties optional',
      'Casting with as const at the call site',
    ],
    correctIndex: 0,
    explanation:
      'Assigning unhandled default cases to never triggers a compile-time error immediately if a new union variant is added later.',
  },
  {
    id: 'ts-nounchecked',
    category: 'TypeScript',
    question: 'What does enabling noUncheckedIndexedAccess in tsconfig.json catch?',
    options: [
      'Circular module imports',
      'Out-of-bounds array or Record lookups that could return undefined at runtime',
      'Unused CSS classes in Tailwind',
      'Missing default exports',
    ],
    correctIndex: 1,
    explanation:
      'Index accesses on arrays or dictionaries include | undefined in their inferred type so null checks are enforced.',
  },
  {
    id: 'sys-cap',
    category: 'System Design',
    question: 'During a network partition in a distributed database, what two properties compete directly?',
    options: [
      'Compression and encryption',
      'Linearizable Consistency and High Availability',
      'Vertical scaling and DNS caching',
      'TLS termination and load balancing',
    ],
    correctIndex: 1,
    explanation:
      'Under network partitions (P), distributed stores must either reject conflicting writes (CP) or allow divergent availability (AP).',
  },
  {
    id: 'sys-stampede',
    category: 'System Design',
    question: 'How do you prevent a cache stampede when thousands of requests miss an expired hot Redis key simultaneously?',
    options: [
      'Set cache TTL to zero seconds',
      'Restart the API instances sequentially',
      'Use single-flight coalescing / distributed locking + randomized TTL jitter',
      'Move hot keys into browser localStorage',
    ],
    correctIndex: 2,
    explanation:
      'Coalescing ensures only one worker recomputes the value from PostgreSQL while jitter prevents synchronized key expirations.',
  },
  {
    id: 'sys-btree',
    category: 'System Design',
    question: 'Given a composite B-Tree index on (org_id, status, created_at), which query filters CANNOT efficiently use the leading index keys?',
    options: [
      'WHERE org_id = 42 AND status = "open"',
      'WHERE org_id = 42 AND status = "open" AND created_at > "2026-01-01"',
      'WHERE status = "open" AND created_at > "2026-01-01"',
      'WHERE org_id = 42 ORDER BY status',
    ],
    correctIndex: 2,
    explanation:
      'B-Tree composite indexes follow the leftmost prefix rule; skipping org_id prevents efficient tree traversal on the index.',
  },
  {
    id: 'sec-jwt',
    category: 'Security',
    question: 'Why should production web apps store authentication session JWTs in HttpOnly Secure cookies rather than localStorage?',
    options: [
      'localStorage is limited to 512 bytes',
      'HttpOnly cookies cannot be read by injected JavaScript during an XSS attack',
      'Cookies automatically compress JWT claims by 80%',
      'Browsers expire localStorage on page reload',
    ],
    correctIndex: 1,
    explanation:
      'JavaScript cannot access HttpOnly cookies via document.cookie, blocking token exfiltration even if an XSS bug occurs.',
  },
  {
    id: 'sec-url',
    category: 'Security',
    question: 'When rendering user-supplied Markdown links inside React, how should href attributes be validated?',
    options: [
      'Allow any string containing a dot',
      'Strip only the word alert()',
      'Enforce an explicit protocol allowlist (https:, http:, mailto:, or relative / paths)',
      'Render links through dangerouslySetInnerHTML',
    ],
    correctIndex: 2,
    explanation:
      'Protocol allowlisting blocks javascript:, data:, and vbscript: payload execution when links are clicked.',
  },
  {
    id: 'sec-csp',
    category: 'Security',
    question: 'Why is strict algorithm pinning (algorithms: ["RS256"]) critical on JWT verification servers?',
    options: [
      'It compresses token payloads faster',
      'It prevents attackers from substituting alg: "none" or signing with a public key under HS256',
      'It eliminates clock skew across microservices',
      'It allows anonymous guest sessions without keys',
    ],
    correctIndex: 1,
    explanation:
      'Without explicit algorithm pinning, vulnerable verifiers can be tricked into treating an RSA public key as an HMAC symmetric secret.',
  },
]

const CATEGORIES: QuizCategory[] = ['All', 'React & Next.js', 'TypeScript', 'System Design', 'Security']
const BEST_SCORE_KEY = 'coderespite_quiz_best_pct_v1'

function subscribeBestScore(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener('coderespite-quiz-updated', callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener('coderespite-quiz-updated', callback)
  }
}

function getBestScoreSnapshot(): number {
  if (typeof window === 'undefined') return 0
  const raw = window.localStorage.getItem(BEST_SCORE_KEY)
  const parsed = raw ? Number(raw) : 0
  return Number.isFinite(parsed) ? parsed : 0
}

export function QuizClient() {
  const [category, setCategory] = useState<QuizCategory>('All')
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const bestPct = useSyncExternalStore(subscribeBestScore, getBestScoreSnapshot, () => 0)

  const questions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => category === 'All' || q.category === category),
    [category]
  )

  const current = questions[index] ?? questions[0]

  const selectCategory = (cat: QuizCategory) => {
    setCategory(cat)
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  const handleSelectOption = (optionIdx: number) => {
    if (selected !== null) return
    setSelected(optionIdx)
    if (optionIdx === current.correctIndex) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex((prev) => prev + 1)
      setSelected(null)
    } else {
      const pct = Math.round((score / questions.length) * 100)
      if (typeof window !== 'undefined' && pct > getBestScoreSnapshot()) {
        window.localStorage.setItem(BEST_SCORE_KEY, String(pct))
        window.dispatchEvent(new CustomEvent('coderespite-quiz-updated'))
      }
      analytics.trackEvent('quiz_completed', {
        category,
        score,
        total: questions.length,
        percentage: pct,
      })
      setFinished(true)
    }
  }

  const reset = () => {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Quiz categories">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              type="button"
              variant={category === cat ? 'primary' : 'outline'}
              size="sm"
              className="h-8 text-xs"
              onClick={() => selectCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
          <Trophy className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
          Personal Best: <strong className="text-foreground">{bestPct}%</strong>
        </div>
      </div>

      {finished ? (
        <Card className="p-8 text-center space-y-5 max-w-2xl mx-auto">
          <Trophy className="h-12 w-12 text-amber-500 mx-auto" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">
              Quiz Complete — {Math.round((score / questions.length) * 100)}%
            </h2>
            <p className="text-sm text-muted-foreground">
              You answered <strong className="text-foreground">{score}</strong> out of{' '}
              <strong className="text-foreground">{questions.length}</strong> correctly in{' '}
              <span className="text-primary font-medium">{category}</span>.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button type="button" onClick={reset} className="gap-1.5">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Retake Quiz
            </Button>
            <Link href="/career/interview-prep">
              <Button variant="outline" className="gap-1.5">
                Explore Deep Interview Q&As
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <Card className="max-w-3xl">
          <CardHeader className="border-b border-border/50 pb-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-semibold text-primary uppercase tracking-wider">
                {current.category}
              </span>
              <span className="font-mono">
                Question {index + 1} / {questions.length} • Score: {score}
              </span>
            </div>
            <CardTitle className="text-lg sm:text-xl leading-snug">{current.question}</CardTitle>
          </CardHeader>

          <CardContent className="p-5 space-y-4">
            <div className="space-y-2.5">
              {current.options.map((opt, idx) => {
                const isPicked = selected === idx
                const isCorrect = idx === current.correctIndex
                let style = 'border-border bg-background hover:bg-secondary/40 text-foreground'

                if (selected !== null) {
                  if (isCorrect) {
                    style = 'border-emerald-500/60 bg-emerald-500/10 text-foreground'
                  } else if (isPicked) {
                    style = 'border-red-500/60 bg-red-500/10 text-foreground'
                  } else {
                    style = 'border-border/40 bg-background/50 text-muted-foreground opacity-70'
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selected !== null}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-lg border text-xs sm:text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${style}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                    )}
                    {selected !== null && isPicked && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                    )}
                  </button>
                )
              })}
            </div>

            {selected !== null && (
              <div className="rounded-lg border border-primary/25 bg-primary/5 p-4 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-primary">
                  Explanation
                </div>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {current.explanation}
                </p>
                <div className="pt-1 flex justify-end">
                  <Button type="button" size="sm" onClick={handleNext} className="gap-1.5">
                    {index + 1 < questions.length ? 'Next Question' : 'View Final Score'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card className="p-5 bg-secondary/20 border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-3xl">
        <div className="space-y-1">
          <div className="text-sm font-semibold flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-primary" aria-hidden="true" />
            Want Daily Timed Coding Drills on Mobile?
          </div>
          <p className="text-xs text-muted-foreground">
            Practice 5-minute streak quizzes, offline flashcards, and coding challenges in the CodeRespite mobile app.
          </p>
        </div>
        <Link href="/apps">
          <Button variant="secondary" size="sm" className="gap-1.5 shrink-0">
            Explore Mobile Apps
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </Link>
      </Card>
    </div>
  )
}
