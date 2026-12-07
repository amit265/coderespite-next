'use client'

import { Children, isValidElement, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

function extractClientText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node)
  }
  if (Array.isArray(node)) {
    return node.map(extractClientText).join('')
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractClientText(node.props.children)
  }
  return ''
}

export function MdxPre({
  children,
  className = '',
  ...props
}: ComponentPropsWithoutRef<'pre'>) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const raw = Children.toArray(children).map(extractClientText).join('')
    if (!raw.trim()) return
    try {
      await navigator.clipboard.writeText(raw.trimEnd())
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <div className="not-prose relative my-5 rounded-xl overflow-hidden border border-border/60 bg-slate-950">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy code snippet"
        className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-slate-900/90 px-2 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            Copy
          </>
        )}
      </button>
      <pre
        {...props}
        className={`p-4 pt-9 font-mono text-xs sm:text-[13px] text-emerald-300 leading-relaxed overflow-x-auto ${className}`}
      >
        {children}
      </pre>
    </div>
  )
}
