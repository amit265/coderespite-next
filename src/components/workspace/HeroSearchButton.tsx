'use client'

import { Search } from 'lucide-react'

export function HeroSearchButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('toggle-search'))}
      className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border border-border bg-card/60 hover:bg-secondary/40 text-muted-foreground hover:text-foreground transition-all duration-300 shadow-lg cursor-pointer group"
    >
      <Search
        className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300 shrink-0"
        aria-hidden="true"
      />
      <span className="text-sm font-medium text-left flex-1 truncate">
        Search 26+ tools, 16 AI assistants, PDF/finance suites, and guides...
      </span>
      <kbd className="hidden sm:inline-flex h-6 select-none items-center gap-0.5 rounded border border-border/80 bg-muted px-2 font-mono text-xs font-medium text-muted-foreground">
        <span>⌘</span>K
      </kbd>
    </button>
  )
}
