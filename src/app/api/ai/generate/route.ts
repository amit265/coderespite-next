import { NextResponse } from 'next/server'
import { getAIBySlug } from '@/lib/data/ai-data'
import { generateLocalHeuristicFallback } from '@/lib/ai/local-fallback'

interface RequestPayload {
  toolSlug?: string
  input?: string
  mode?: string
  userApiKey?: string
  messages?: Array<{ role: 'user' | 'assistant'; content: string }>
}

// Basic per-instance in-memory rate limit for shared server key
const rateWindow = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const record = rateWindow.get(ip)
  if (!record || now > record.resetAt) {
    rateWindow.set(ip, { count: 1, resetAt: now + 60_000 })
    return true
  }
  if (record.count >= 12) return false
  record.count++
  return true
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestPayload
    const toolSlug = body.toolSlug || ''
    const input = (body.input || '').trim()
    const mode = body.mode
    const userApiKey = (body.userApiKey || '').trim()
    const tool = getAIBySlug(toolSlug)

    if (!tool) {
      return NextResponse.json({ error: 'Unknown AI assistant slug.' }, { status: 400 })
    }

    if (!input && (!body.messages || body.messages.length === 0)) {
      return NextResponse.json({ error: 'Input prompt cannot be empty.' }, { status: 400 })
    }

    if (input.length > 16_000) {
      return NextResponse.json(
        { error: 'Input exceeds 16,000 character safety limit.' },
        { status: 400 }
      )
    }

    const serverKey = (process.env.GROQ_API_KEY || '').trim()
    const effectiveKey = userApiKey || serverKey

    if (!effectiveKey) {
      const content = generateLocalHeuristicFallback(toolSlug, input, mode)
      return NextResponse.json({
        mode: 'heuristic',
        model: 'local-heuristic',
        content,
      })
    }

    if (!userApiKey) {
      const forwarded = request.headers.get('x-forwarded-for') || 'anonymous'
      const clientIp = forwarded.split(',')[0].trim()
      if (!checkRateLimit(clientIp)) {
        return NextResponse.json(
          {
            error:
              'Shared server AI rate limit reached (12/min). Add your own free Groq API key (BYOK) for unlimited usage.',
          },
          { status: 429 }
        )
      }
    }

    const systemContext = mode
      ? `${tool.systemPrompt}\nSelected mode/target: ${mode}.`
      : tool.systemPrompt

    const chatMessages =
      body.messages && body.messages.length > 0
        ? [
            { role: 'system' as const, content: systemContext },
            ...body.messages.slice(-10),
          ]
        : [
            { role: 'system' as const, content: systemContext },
            { role: 'user' as const, content: input },
          ]

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${effectiveKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.25,
        max_tokens: 1800,
        messages: chatMessages,
      }),
    })

    if (!groqRes.ok) {
      const errText = await groqRes.text()
      return NextResponse.json(
        {
          error: `Groq API error (${groqRes.status}). Check your API key or try again.`,
          details: errText.slice(0, 200),
        },
        { status: groqRes.status === 401 ? 401 : 502 }
      )
    }

    const data = (await groqRes.json()) as {
      choices?: Array<{ message?: { content?: string } }>
      model?: string
    }
    const content = data.choices?.[0]?.message?.content?.trim()

    if (!content) {
      return NextResponse.json(
        { error: 'Received an empty response from the AI provider.' },
        { status: 502 }
      )
    }

    return NextResponse.json({
      mode: userApiKey ? 'byok-groq' : 'server-groq',
      model: data.model || 'llama-3.3-70b-versatile',
      content,
    })
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Unexpected server error.',
      },
      { status: 500 }
    )
  }
}
