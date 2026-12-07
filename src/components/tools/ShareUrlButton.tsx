'use client'

import { useState } from 'react'
import { Share2, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'

export function ShareUrlButton({
  buildQuery,
  toolSlug,
}: {
  buildQuery: () => Record<string, string>
  toolSlug: string
}) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const params = new URLSearchParams()
    for (const [key, val] of Object.entries(buildQuery())) {
      if (val && val.length <= 1500) {
        params.set(key, val)
      }
    }

    const queryStr = params.toString()
    const shareUrl = `${window.location.origin}${window.location.pathname}${
      queryStr ? `?${queryStr}` : ''
    }`

    window.history.replaceState(null, '', shareUrl)

    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      analytics.trackEvent('tool_share', { tool: toolSlug })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleShare}
      className="h-8 px-3 text-xs gap-1.5"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Share Link</span>
        </>
      )}
    </Button>
  )
}
