'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'
import { ShieldAlert, Play, Key, Users, Info, Copy, Check, AlertTriangle, ShieldCheck } from 'lucide-react'

const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImRlbW8ta2V5In0.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFtaXQgRGV2ZWxvcGVyIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzY1MDAwMDAwLCJleHAiOjE5MDAwMDAwMDAsImlzcyI6ImNvZGVyZXNwaXRlLmluIiwiYXVkIjoiZGV2ZWxvcGVyLWNvY2twaXQifQ.demo-signature'

function decodeBase64UrlJson(segment: string): Record<string, unknown> {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/')
  const padLen = (4 - (normalized.length % 4)) % 4
  const padded = normalized + '='.repeat(padLen)
  const binary = window.atob(padded)
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  const text = new TextDecoder().decode(bytes)
  return JSON.parse(text) as Record<string, unknown>
}

function base64UrlToUint8Array(segment: string): Uint8Array {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/')
  const padLen = (4 - (normalized.length % 4)) % 4
  const padded = normalized + '='.repeat(padLen)
  const binary = window.atob(padded)
  return Uint8Array.from(binary, (c) => c.charCodeAt(0))
}

export function JwtDecoderClient() {
  const [token, setToken] = useState('')
  const [secret, setSecret] = useState('')
  const [header, setHeader] = useState<Record<string, unknown> | null>(null)
  const [payload, setPayload] = useState<Record<string, unknown> | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [sigStatus, setSigStatus] = useState<'unverified' | 'valid' | 'invalid' | 'unsupported'>('unverified')
  const [isExpired, setIsExpired] = useState(false)
  const [copiedPayload, setCopiedPayload] = useState(false)

  const decodeAndVerify = async (rawToken: string, hmacSecret: string) => {
    setError(null)
    setHeader(null)
    setPayload(null)
    setIsExpired(false)
    setSigStatus('unverified')

    if (!rawToken.trim()) return

    const parts = rawToken.trim().split('.')
    if (parts.length !== 3) {
      setError('Invalid JWT structure. Expected 3 Base64URL segments separated by dots (header.payload.signature).')
      return
    }

    try {
      const decodedHeader = decodeBase64UrlJson(parts[0])
      const decodedPayload = decodeBase64UrlJson(parts[1])
      setHeader(decodedHeader)
      setPayload(decodedPayload)
      setIsExpired(
        typeof decodedPayload.exp === 'number'
          ? decodedPayload.exp * 1000 < Date.now()
          : false
      )
      analytics.trackEvent('tool_run', { tool: 'jwt-decoder' })

      if (hmacSecret.trim()) {
        const alg = String(decodedHeader.alg || '')
        const hashMap: Record<string, 'SHA-256' | 'SHA-384' | 'SHA-512'> = {
          HS256: 'SHA-256',
          HS384: 'SHA-384',
          HS512: 'SHA-512',
        }
        const sha = hashMap[alg]
        if (!sha) {
          setSigStatus('unsupported')
          return
        }

        const keyBytes = new TextEncoder().encode(hmacSecret)
        const cryptoKey = await window.crypto.subtle.importKey(
          'raw',
          keyBytes,
          { name: 'HMAC', hash: sha },
          false,
          ['verify']
        )
        const signingInput = new TextEncoder().encode(`${parts[0]}.${parts[1]}`)
        const sigBytes = base64UrlToUint8Array(parts[2])
        const isValid = await window.crypto.subtle.verify(
          'HMAC',
          cryptoKey,
          sigBytes.buffer as ArrayBuffer,
          signingInput
        )
        setSigStatus(isValid ? 'valid' : 'invalid')
      }
    } catch {
      setError('Failed to decode Base64URL JSON segments. Check token formatting.')
    }
  }

  const handleClear = () => {
    setToken('')
    setSecret('')
    setHeader(null)
    setPayload(null)
    setError(null)
    setIsExpired(false)
    setSigStatus('unverified')
  }

  const handleLoadSample = () => {
    setToken(SAMPLE_JWT)
    void decodeAndVerify(SAMPLE_JWT, secret)
  }

  const handleCopyPayload = async () => {
    if (!payload) return
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2))
      setCopiedPayload(true)
      setTimeout(() => setCopiedPayload(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  const formatTimestamp = (val: unknown) => {
    if (typeof val !== 'number') return null
    return new Date(val * 1000).toLocaleString()
  }

  const expNumber = typeof payload?.exp === 'number' ? payload.exp : null

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <Card className="flex flex-col h-[260px]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/40 py-2.5 bg-secondary/15">
            <label htmlFor="jwt-token-input" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <ShieldAlert className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              ENCODED_JWT_TOKEN
            </label>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={handleLoadSample}>
                Sample
              </Button>
              <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 text-destructive hover:bg-destructive/10" onClick={handleClear}>
                Clear
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="jwt-token-input"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste encoded JWT here (eyJhbGciOi...)"
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none text-foreground placeholder-muted-foreground/40 leading-relaxed break-all"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-2">
            <label htmlFor="jwt-secret-input" className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
              Optional HMAC Secret (HS256 / HS384 / HS512 Verify)
            </label>
            <input
              id="jwt-secret-input"
              type="password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder="Enter secret to verify signature locally..."
              className="w-full h-9 px-3 rounded-lg border border-border bg-card font-mono text-xs outline-none focus:ring-1 focus:ring-primary"
            />
          </CardContent>
        </Card>

        <Button onClick={() => void decodeAndVerify(token, secret)} className="w-full h-10 text-xs font-semibold">
          <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          Decode {secret.trim() ? '& Verify Signature' : 'Token'}
        </Button>

        {error && (
          <div role="alert" className="p-3.5 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-mono flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">{error}</p>
          </div>
        )}
      </div>

      <div className="lg:col-span-7 space-y-4">
        {header && payload ? (
          <div className="space-y-4">
            <Card className="border-violet-500/20 bg-violet-500/5">
              <CardHeader className="py-2.5 border-b border-violet-500/10">
                <span className="text-[10px] font-bold tracking-wider text-violet-700 dark:text-violet-400 uppercase font-mono flex items-center gap-1.5">
                  <Key className="h-3.5 w-3.5" aria-hidden="true" />
                  HEADER (ALGORITHM &amp; TOKEN TYPE)
                </span>
              </CardHeader>
              <CardContent className="p-4">
                <pre className="font-mono text-xs text-violet-700 dark:text-violet-300 leading-relaxed overflow-x-auto">
                  {JSON.stringify(header, null, 2)}
                </pre>
              </CardContent>
            </Card>

            <Card className="border-blue-500/20 bg-blue-500/5">
              <CardHeader className="py-2.5 border-b border-blue-500/10 flex flex-row items-center justify-between">
                <span className="text-[10px] font-bold tracking-wider text-blue-700 dark:text-blue-400 uppercase font-mono flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  PAYLOAD (CLAIMS)
                </span>
                <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2" onClick={handleCopyPayload}>
                  {copiedPayload ? <Check className="h-3 w-3 mr-1 text-emerald-500" /> : <Copy className="h-3 w-3 mr-1" />}
                  {copiedPayload ? 'Copied' : 'Copy JSON'}
                </Button>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <pre className="font-mono text-xs text-blue-700 dark:text-blue-300 leading-relaxed overflow-x-auto">
                  {JSON.stringify(payload, null, 2)}
                </pre>

                <div className="border-t border-blue-500/10 pt-3 space-y-2">
                  <div className="text-[10px] font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1">
                    <Info className="h-3 w-3" aria-hidden="true" /> Claim Interpretations
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    {expNumber !== null && (
                      <div className="p-2 rounded bg-card/50 border border-border/30">
                        <span className="text-[10px] uppercase font-bold block text-blue-700 dark:text-blue-400">
                          Expiration (exp) — {isExpired ? 'EXPIRED' : 'ACTIVE'}
                        </span>
                        <span className={isExpired ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}>
                          {formatTimestamp(expNumber)}
                        </span>
                      </div>
                    )}
                    {typeof payload.iat === 'number' && (
                      <div className="p-2 rounded bg-card/50 border border-border/30">
                        <span className="text-[10px] uppercase font-bold block text-blue-700 dark:text-blue-400">Issued At (iat)</span>
                        <span className="text-foreground">{formatTimestamp(payload.iat)}</span>
                      </div>
                    )}
                    {typeof payload.iss === 'string' && (
                      <div className="p-2 rounded bg-card/50 border border-border/30">
                        <span className="text-[10px] uppercase font-bold block text-blue-700 dark:text-blue-400">Issuer (iss)</span>
                        <span className="text-foreground truncate block">{payload.iss}</span>
                      </div>
                    )}
                    {typeof payload.sub === 'string' && (
                      <div className="p-2 rounded bg-card/50 border border-border/30">
                        <span className="text-[10px] uppercase font-bold block text-blue-700 dark:text-blue-400">Subject (sub)</span>
                        <span className="text-foreground truncate block">{payload.sub}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/40 text-xs py-3 px-4 font-mono flex items-center justify-between" hoverEffect={false}>
              {sigStatus === 'valid' && (
                <span className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  HMAC Signature Verified Locally
                </span>
              )}
              {sigStatus === 'invalid' && (
                <span className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-semibold">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  HMAC Signature Mismatch
                </span>
              )}
              {sigStatus === 'unsupported' && (
                <span className="text-amber-400">
                  Signature not checked (client verifier supports HS256/HS384/HS512; asymmetric RSA/ECDSA requires public key).
                </span>
              )}
              {sigStatus === 'unverified' && (
                <span className="text-muted-foreground">
                  Signature not verified — provide an HMAC secret on the left to verify locally.
                </span>
              )}
            </Card>
          </div>
        ) : (
          <div className="border border-dashed border-border/60 rounded-xl h-[380px] flex flex-col items-center justify-center text-center text-muted-foreground space-y-2 p-6">
            <ShieldAlert className="h-8 w-8 text-muted-foreground/30" aria-hidden="true" />
            <p className="text-sm font-semibold text-foreground/80">Ready to Decode JWT</p>
            <p className="text-xs max-w-sm">
              Paste a JWT string or click Sample to decode header claims, check expiration timestamps, and verify HMAC signatures offline.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
