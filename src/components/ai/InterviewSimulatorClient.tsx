'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SafeMarkdown } from '@/components/ui/SafeMarkdown'
import { MessagesSquare, Play, Send, Terminal, CheckCircle2, User, Loader2 } from 'lucide-react'

interface ChatMsg {
  sender: 'interviewer' | 'candidate'
  text: string
}

const TRACK_QUESTIONS: Record<'frontend' | 'system', string[]> = {
  frontend: [
    'Welcome! Let us start with React rendering. When would you choose useLayoutEffect over useEffect, and what risks does useLayoutEffect carry in SSR?',
    'How do you avoid unnecessary re-render cascades in large React component trees without overusing memo everywhere?',
    'In Next.js App Router, how do you optimize LCP and INP on an interactive dashboard page?',
  ],
  system: [
    'Design a real-time global leaderboard for 10M daily active players. What storage engine and data structure power top-K lookups at low latency?',
    'How would you shard a multi-tenant write-heavy database without creating hot partitions?',
    'Explain how you prevent cache stampedes when a hot Redis key expires under peak traffic.',
  ],
}

export function InterviewSimulatorClient() {
  const [track, setTrack] = useState<'frontend' | 'system'>('frontend')
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [input, setInput] = useState('')
  const [step, setStep] = useState(0)
  const [sessionActive, setSessionActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [userApiKey, setUserApiKey] = useState('')

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        setUserApiKey(localStorage.getItem('coderespite_groq_api_key') || '')
      } catch {
        // Ignore storage errors
      }
    })
    return () => cancelAnimationFrame(id)
  }, [])

  const handleStart = () => {
    setStep(0)
    setMessages([{ sender: 'interviewer', text: TRACK_QUESTIONS[track][0] }])
    setSessionActive(true)
  }

  const handleSend = async () => {
    const candidateText = input.trim()
    if (!candidateText || !sessionActive || loading) return

    const updated = [...messages, { sender: 'candidate' as const, text: candidateText }]
    setMessages(updated)
    setInput('')
    setLoading(true)

    const nextStep = step + 1
    setStep(nextStep)

    try {
      const apiMessages = updated.map((m) => ({
        role: m.sender === 'candidate' ? ('user' as const) : ('assistant' as const),
        content: m.text,
      }))

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toolSlug: 'interview-simulator',
          mode: track,
          input: candidateText,
          messages: apiMessages,
          userApiKey: userApiKey.trim() || undefined,
        }),
      })

      const data = (await res.json()) as { mode?: string; content?: string }

      if (res.ok && data.mode && data.mode !== 'heuristic' && data.content) {
        setMessages((prev) => [...prev, { sender: 'interviewer', text: data.content as string }])
        setLoading(false)
        return
      }
    } catch {
      // Fall back to curated rubric questions below
    }

    const questions = TRACK_QUESTIONS[track]
    if (nextStep < questions.length) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'interviewer',
          text: `Good structured points (${candidateText.split(/\s+/).length} words). Next question:\n\n${questions[nextStep]}`,
        },
      ])
    } else {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'interviewer',
          text: 'Session complete! Tip: add a free Groq API key in /dashboard for dynamic follow-up probing tailored to your answers, or review Q&As in /career/interview-prep.',
        },
      ])
      setSessionActive(false)
    }
    setLoading(false)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-4 space-y-4">
        <Card>
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <MessagesSquare className="h-4 w-4 text-violet-500" aria-hidden="true" />
              Select Interview Track
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            <div className="flex flex-col gap-2">
              <Button
                type="button"
                variant={track === 'frontend' ? 'primary' : 'outline'}
                onClick={() => setTrack('frontend')}
                className="h-9 text-xs justify-start px-4"
                disabled={sessionActive}
              >
                Frontend Engineering (React / Next.js)
              </Button>
              <Button
                type="button"
                variant={track === 'system' ? 'primary' : 'outline'}
                onClick={() => setTrack('system')}
                className="h-9 text-xs justify-start px-4"
                disabled={sessionActive}
              >
                Distributed System Design
              </Button>
            </div>

            <Button type="button" onClick={handleStart} className="w-full h-10 text-xs font-semibold" variant="secondary">
              <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              {sessionActive ? 'Restart Mock Session' : 'Start Mock Session'}
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-8">
        <Card className="flex flex-col h-[460px]">
          <CardHeader className="border-b border-border/40 py-2.5 bg-secondary/15 flex flex-row items-center justify-between">
            <span className="text-xs font-semibold flex items-center gap-1.5 font-mono">
              <Terminal className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
              INTERVIEW_CONSOLE
            </span>
            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
              {sessionActive ? 'Active Round' : 'Standby'}
            </span>
          </CardHeader>

          <CardContent className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.length > 0 ? (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.sender === 'candidate' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                  }`}
                >
                  <div
                    className={`h-7 w-7 rounded-full shrink-0 flex items-center justify-center text-white ${
                      msg.sender === 'candidate' ? 'bg-blue-600' : 'bg-violet-600'
                    }`}
                  >
                    {msg.sender === 'candidate' ? (
                      <User className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <div
                    className={`p-3 rounded-xl text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'candidate'
                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                        : 'bg-secondary text-foreground rounded-tl-none border border-border/40'
                    }`}
                  >
                    <SafeMarkdown content={msg.text} />
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground space-y-2">
                <MessagesSquare className="h-8 w-8 text-muted-foreground/30" aria-hidden="true" />
                <p className="text-sm font-semibold text-foreground/80">Simulator Ready</p>
                <p className="text-xs max-w-sm">
                  Select Frontend or System Design on the left and click Start Mock Session.
                </p>
              </div>
            )}
          </CardContent>

          {sessionActive && (
            <div className="border-t border-border/40 p-3 bg-secondary/10 flex gap-2">
              <label htmlFor="interview-answer-input" className="visually-hidden">
                Interview answer
              </label>
              <input
                id="interview-answer-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && void handleSend()}
                placeholder="Explain your architecture or reasoning..."
                className="flex-1 h-9 px-3 rounded-lg border border-border bg-card text-xs outline-none focus:ring-1 focus:ring-primary"
              />
              <Button
                type="button"
                onClick={() => void handleSend()}
                disabled={loading || !input.trim()}
                size="icon"
                aria-label="Send interview answer"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
