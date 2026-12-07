'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ArrowRight, ChevronDown, Search, Sparkles } from 'lucide-react'

type InterviewCategory = 'All' | 'Frontend' | 'React & Next.js' | 'Backend' | 'System Design' | 'Security & SQL'

interface InterviewQuestion {
  id: string
  category: Exclude<InterviewCategory, 'All'>
  level: 'Core' | 'Senior' | 'Architecture'
  question: string
  summary: string
  answerPoints: string[]
  followUp: string
}

const QUESTIONS: InterviewQuestion[] = [
  {
    id: 'ssr-rsc',
    category: 'React & Next.js',
    level: 'Senior',
    question: 'How do React Server Components differ from traditional SSR?',
    summary: 'Streaming zero-bundle-size component trees vs hydrating client JavaScript.',
    answerPoints: [
      'Traditional SSR renders HTML on the server, then ships and executes the full component JS bundle in the browser during hydration.',
      'React Server Components (RSC) execute only on the server and serialize rendered UI payloads without shipping their dependencies or code to the client bundle.',
      'Interactive islands are isolated inside `"use client"` boundaries so state, event handlers, and browser APIs remain lightweight.',
    ],
    followUp: 'When would a Server Component cause unnecessary re-renders or waterfall fetches?',
  },
  {
    id: 'hydration-mismatch',
    category: 'React & Next.js',
    level: 'Core',
    question: 'What causes a React hydration mismatch and how do you eliminate it?',
    summary: 'Server HTML diverging from initial client render due to non-deterministic values.',
    answerPoints: [
      'Common triggers include reading window/localStorage, Date.now(), Math.random(), or Locale formatting directly during initial render.',
      'Avoid syncing client state inside useEffect with synchronous setState when useSyncExternalStore can subscribe cleanly without flash or lint violations.',
      'For truly client-only widgets, defer dynamic content until mounted or pass consistent UTC/ISO timestamps from the server.',
    ],
    followUp: 'How does useSyncExternalStore help with localStorage themes in React 19?',
  },
  {
    id: 'event-loop',
    category: 'Frontend',
    level: 'Core',
    question: 'Explain microtasks vs macrotasks in the browser event loop.',
    summary: 'Why Promise callbacks run before setTimeout(fn, 0) and requestAnimationFrame.',
    answerPoints: [
      'After the current call stack clears, the runtime drains the entire microtask queue (Promise.then, queueMicrotask, MutationObserver) before yielding to rendering.',
      'Macrotasks (setTimeout, setInterval, UI events) execute one task per event-loop turn, allowing paint and layout frames in between.',
      'An infinite loop of recursive microtasks starves UI painting and freezes the main thread.',
    ],
    followUp: 'How do you keep Interaction to Next Paint (INP) under 200ms during heavy updates?',
  },
  {
    id: 'core-web-vitals',
    category: 'Frontend',
    level: 'Senior',
    question: 'How do you diagnose and fix poor LCP, INP, and CLS scores?',
    summary: 'Optimizing hero media priority, main-thread responsiveness, and layout stability.',
    answerPoints: [
      'LCP: Server-render hero content without opacity-0 JS mount animations, inline critical font metrics, and prioritize hero images with fetchpriority="high".',
      'INP: Split heavy synchronous loops with scheduler.yield() or Web Workers and avoid giant synchronous state cascades on keystrokes.',
      'CLS: Reserve explicit width/height or aspect-ratio on images/embeds and avoid injecting banners above existing viewport content.',
    ],
    followUp: 'Why does Framer Motion initial={{ opacity: 0 }} on above-the-fold H1 hurt LCP?',
  },
  {
    id: 'css-containment',
    category: 'Frontend',
    level: 'Senior',
    question: 'How does content-visibility: auto improve rendering performance on long grids?',
    summary: 'Skipping off-screen layout and paint work while preserving DOM structure.',
    answerPoints: [
      'CSS content-visibility: auto lets the browser defer layout and paint calculations for off-screen subtrees until scrolled near the viewport.',
      'Pairing it with contain-intrinsic-size: auto 340px reserves approximate height so scrollbar geometry stays accurate without jumps.',
    ],
    followUp: 'When should you avoid content-visibility: auto on hero or interactive dialogs?',
  },
  {
    id: 'node-backpressure',
    category: 'Backend',
    level: 'Senior',
    question: 'How do streams and backpressure work in Node.js?',
    summary: 'Preventing memory exhaustion when producers outpace slow consumers.',
    answerPoints: [
      'When writable.write(chunk) returns false, its internal buffer reached highWaterMark and the readable source must pause.',
      'Using stream.pipeline() handles pause/resume backpressure automatically and guarantees proper error forwarding and cleanup.',
    ],
    followUp: 'How would you stream a 2GB CSV export from PostgreSQL without OOM?',
  },
  {
    id: 'idempotency',
    category: 'Backend',
    level: 'Senior',
    question: 'How do you implement idempotent POST APIs for payments or webhooks?',
    summary: 'Safe client retries using Idempotency-Key headers and atomic persistence.',
    answerPoints: [
      'Clients send a unique UUID in an Idempotency-Key header generated per logical intent.',
      'The server acquires a short-lived lock or unique DB constraint on (tenant_id, idempotency_key) and replays the stored status/body on duplicate retries.',
      'Validate that the request payload hash matches the original request to reject accidental key reuse with different amounts.',
    ],
    followUp: 'What happens if the worker crashes after charging the card but before saving the idempotency record?',
  },
  {
    id: 'rate-limiting',
    category: 'System Design',
    level: 'Architecture',
    question: 'Compare Token Bucket vs Sliding Window Log vs Sliding Window Counter rate limiters.',
    summary: 'Accuracy vs Redis memory footprint under burst traffic.',
    answerPoints: [
      'Token Bucket allows short controlled bursts up to bucket capacity while enforcing a steady refill rate.',
      'Sliding Window Log tracks every request timestamp in a sorted set: exact accuracy, higher memory per active user.',
      'Sliding Window Counter blends the previous and current fixed window weighted by overlap, achieving near-exact accuracy in O(1) Redis memory.',
    ],
    followUp: 'How do you handle race conditions in Redis rate limit checks without heavy locks?',
  },
  {
    id: 'sharding-replication',
    category: 'System Design',
    level: 'Architecture',
    question: 'When should you partition/shard a database versus scaling read replicas?',
    summary: 'Fixing read throughput bottlenecks vs write throughput and working-set size limits.',
    answerPoints: [
      'Read replicas solve read-heavy workloads and regional latency, accepting replication lag for eventual reads.',
      'Horizontal sharding splits writes and active B-tree indexes across nodes when write IOPS or dataset RAM exceeds a single primary.',
      'Always optimize indexing, connection pooling, query batching, and caching before taking on cross-shard join complexity.',
    ],
    followUp: 'How do you migrate shard counts smoothly without rehashing every row?',
  },
  {
    id: 'caching-strategies',
    category: 'System Design',
    level: 'Senior',
    question: 'Explain cache stampede (thundering herd) and how to mitigate it.',
    summary: 'Preventing simultaneous DB overload when a hot cache key expires.',
    answerPoints: [
      'Single-flight coalescing / distributed mutex ensures only one worker recomputes the missed key while peers await or read stale.',
      'Stale-While-Revalidate serves slightly expired values while triggering one async background refresh.',
      'Add random jitter to TTLs so keys populated during a batch deploy do not expire at the exact same millisecond.',
    ],
    followUp: 'When does write-through caching cause unnecessary memory churn?',
  },
  {
    id: 'jwt-security',
    category: 'Security & SQL',
    level: 'Core',
    question: 'What are the biggest security pitfalls when validating JWTs in production?',
    summary: 'Algorithm confusion, unsigned tokens, secret strength, and XSS token theft.',
    answerPoints: [
      'Explicitly pin accepted signing algorithms (e.g., HS256 or RS256) on verification so attackers cannot downgrade to "alg": "none" or forge HMAC with an RSA public key.',
      'Store session JWTs in HttpOnly, Secure, SameSite=Lax cookies rather than localStorage to protect against XSS exfiltration.',
      'Enforce short access-token TTLs plus rotating refresh tokens with server-side revocation lists.',
    ],
    followUp: 'How do you immediately revoke access when a user changes their password?',
  },
  {
    id: 'xss-sanitization',
    category: 'Security & SQL',
    level: 'Senior',
    question: 'Why is regex sanitization unsafe for untrusted HTML, and what should you use instead?',
    summary: 'Using declarative React JSX, DOMPurify, or strict URL allowlists.',
    answerPoints: [
      'HTML parsers tolerate malformed tags and encoding tricks that break naive regular expressions.',
      'Rendering structured markdown/text straight into React elements avoids HTML DOM sinks (innerHTML / dangerouslySetInnerHTML) completely.',
      'Always validate href/src URL schemes against an explicit allowlist (https:, http:, /) to block javascript: execution.',
    ],
    followUp: 'What does Content-Security-Policy script-src strict-dynamic mitigate?',
  },
  {
    id: 'sql-indexing',
    category: 'Security & SQL',
    level: 'Senior',
    question: 'Explain the leftmost prefix rule in composite B-Tree indexes.',
    summary: 'Designing multi-column PostgreSQL/MySQL indexes for range and equality predicates.',
    answerPoints: [
      'An index on (tenant_id, status, created_at) accelerates lookups filtering on tenant_id, or (tenant_id, status), or all three.',
      'A query filtering only on status skips the leftmost column and usually falls back to a sequential scan unless a separate index exists.',
      'Place equality columns before range columns (>, <, BETWEEN) because range scans stop composite index utilization for subsequent columns.',
    ],
    followUp: 'How do covering indexes (INCLUDE) avoid heap table lookups?',
  },
  {
    id: 'cap-theorem',
    category: 'System Design',
    level: 'Architecture',
    question: 'What does CAP theorem mean in practice during a network partition?',
    summary: 'Choosing Consistency vs Availability under P, plus latency tradeoffs (PACELC).',
    answerPoints: [
      'Partitions are inevitable in distributed systems; when links break, nodes must either refuse conflicting writes (CP, e.g., Raft/ZooKeeper) or accept potentially stale/divergent writes (AP).',
      'PACELC extends CAP: even without partitions (Else), distributed stores trade off replication Latency against strong Consistency.',
    ],
    followUp: 'Why is "2 of 3 (CA)" misleading for multi-node databases?',
  },
]

const CATEGORIES: InterviewCategory[] = [
  'All',
  'Frontend',
  'React & Next.js',
  'Backend',
  'System Design',
  'Security & SQL',
]

export function InterviewPrepClient() {
  const [category, setCategory] = useState<InterviewCategory>('All')
  const [search, setSearch] = useState('')
  const [openId, setOpenId] = useState<string | null>(QUESTIONS[0].id)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return QUESTIONS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false
      if (!q) return true
      return (
        item.question.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.answerPoints.some((p) => p.toLowerCase().includes(q))
      )
    })
  }, [category, search])

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-3 justify-between items-stretch md:items-center">
        <div className="relative flex-1 max-w-md">
          <Search
            className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter questions (e.g. hydration, JWT, index, Redis)..."
            aria-label="Filter interview questions"
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <Link href="/ai/interview-simulator">
          <Button variant="secondary" size="sm" className="gap-1.5 w-full md:w-auto">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            Practice Live in AI Simulator
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </Link>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Interview topics">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            type="button"
            variant={category === cat ? 'primary' : 'outline'}
            size="sm"
            className="h-8 text-xs"
            onClick={() => setCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="text-xs text-muted-foreground">
        Showing <strong className="text-foreground">{filtered.length}</strong> of {QUESTIONS.length} technical questions
      </div>

      <div className="space-y-3">
        {filtered.map((item) => {
          const isOpen = openId === item.id
          return (
            <Card key={item.id} className="overflow-hidden border-border/60">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-secondary/20 transition-colors cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    <span className="text-primary uppercase tracking-wider">{item.category}</span>
                    <span className="px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                      {item.level}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-bold text-foreground">
                    {item.question}
                  </h2>
                  <p className="text-xs text-muted-foreground">{item.summary}</p>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 mt-1 text-muted-foreground transition-transform ${
                    isOpen ? 'rotate-180 text-primary' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <CardContent className="px-4 sm:px-5 pb-5 pt-2 border-t border-border/40 bg-secondary/10 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                    High-Signal Answer Framework
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {item.answerPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-border/30 text-xs text-muted-foreground">
                    <strong className="text-foreground">Likely Follow-Up:</strong> {item.followUp}
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}

        {filtered.length === 0 && (
          <Card className="p-8 text-center text-sm text-muted-foreground">
            No matching questions found. Try clearing your filter or switching categories.
          </Card>
        )}
      </div>
    </div>
  )
}
