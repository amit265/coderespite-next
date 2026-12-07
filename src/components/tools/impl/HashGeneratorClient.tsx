'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { computeMd5Hex } from '@/lib/tools/md5'
import { analytics } from '@/lib/analytics'
import { Terminal, Check, Copy, RefreshCw, Key } from 'lucide-react'

interface HashResult {
  md5: string
  sha1: string
  sha256: string
  sha512: string
}

async function computeDigestHex(algo: 'SHA-1' | 'SHA-256' | 'SHA-512', bytes: Uint8Array): Promise<string> {
  const buf = await window.crypto.subtle.digest(algo, bytes.buffer as ArrayBuffer)
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function HashGeneratorClient() {
  const [text, setText] = useState('hello world')
  const [hashes, setHashes] = useState<HashResult>({
    md5: '5eb63bbbe01eeed093cb22bb8f5acdc3',
    sha1: '2aae6c35c94fcfb415dbe95f408b9ce91ee846ed',
    sha256: 'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9',
    sha512:
      '309ecc489c12d6eb4cc40f50c902f2b4d0ed77ee511a7c7a9bcd3ca86d4cd86f989dd35bc5ff499670da34255b45b0cfd830e81f605dcf7dc5542e93ae9cd76f',
  })
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const computeHashes = async (value: string) => {
    setText(value)
    const encoded = new TextEncoder().encode(value)
    const md5 = computeMd5Hex(value)
    const [sha1, sha256, sha512] = await Promise.all([
      computeDigestHex('SHA-1', encoded),
      computeDigestHex('SHA-256', encoded),
      computeDigestHex('SHA-512', encoded),
    ])
    setHashes({ md5, sha1, sha256, sha512 })
  }

  const handleCopy = async (val: string, key: string) => {
    try {
      await navigator.clipboard.writeText(val)
      setCopiedKey(key)
      analytics.trackEvent('tool_copy', { tool: 'hash-generator', algo: key })
      setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  const entries = [
    { key: 'md5', label: 'MD5 (RFC 1321)', val: hashes.md5 },
    { key: 'sha1', label: 'SHA-1 (160-bit)', val: hashes.sha1 },
    { key: 'sha256', label: 'SHA-256 (256-bit)', val: hashes.sha256 },
    { key: 'sha512', label: 'SHA-512 (512-bit)', val: hashes.sha512 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <Card className="flex flex-col h-[260px]">
          <CardHeader className="py-3 border-b border-border/40 bg-secondary/15">
            <label htmlFor="hash-input" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5 font-mono">
              <Terminal className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
              PLAIN_TEXT_INPUT
            </label>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <textarea
              id="hash-input"
              value={text}
              onChange={(e) => void computeHashes(e.target.value)}
              placeholder="Type or paste string to hash in real time..."
              className="w-full h-full p-4 font-mono text-xs bg-transparent border-0 outline-none resize-none text-foreground placeholder-muted-foreground/40 leading-relaxed"
              spellCheck={false}
            />
          </CardContent>
        </Card>

        <Button
          onClick={() => {
            void computeHashes(text)
            analytics.trackEvent('tool_run', { tool: 'hash-generator' })
          }}
          className="w-full h-10 text-xs font-semibold"
        >
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          Recompute Digests
        </Button>
      </div>

      <div className="lg:col-span-7 space-y-4">
        {entries.map((item) => (
          <Card key={item.key} className="border-border/40 bg-card/60">
            <CardHeader className="py-2.5 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase font-mono flex items-center gap-1.5">
                <Key className="h-3.5 w-3.5 text-violet-700 dark:text-violet-400" aria-hidden="true" />
                {item.label}
              </span>
              <Button variant="secondary" size="sm" className="h-6 text-[10px] px-2.5" onClick={() => void handleCopy(item.val, item.key)}>
                {copiedKey === item.key ? <Check className="h-3 w-3 mr-1 text-emerald-500" /> : <Copy className="h-3 w-3 mr-1" />}
                {copiedKey === item.key ? 'Copied' : 'Copy'}
              </Button>
            </CardHeader>
            <CardContent className="p-4">
              <div className="font-mono text-xs text-emerald-700 dark:text-emerald-400 break-all select-all leading-relaxed">
                {item.val}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
