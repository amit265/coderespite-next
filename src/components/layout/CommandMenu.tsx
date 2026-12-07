'use client'

import { useEffect, useState, useRef, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
  Search,
  Sparkles,
  Wrench,
  BookOpen,
  Bug,
  Folder,
  Compass,
  Terminal,
  Layers,
  Box,
} from 'lucide-react'
import type { SearchEntry } from '@/lib/search-index'

function getCategoryIcon(category: SearchEntry['category']) {
  switch (category) {
    case 'AI Workspace':
      return Sparkles
    case 'Utilities':
      return Wrench
    case 'Learning Hub':
      return BookOpen
    case 'Debug Hub':
      return Bug
    case 'Templates':
    case 'Collections':
      return Layers
    case 'Topic Hubs':
      return Box
    case 'Projects':
      return Folder
    default:
      return Compass
  }
}

export function CommandMenu({ items }: { items: SearchEntry[] }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items.slice(0, 24)
    return items
      .filter((item) => {
        const haystack =
          `${item.title} ${item.description} ${item.category} ${item.keywords || ''}`.toLowerCase()
        return haystack.includes(q)
      })
      .slice(0, 35)
  }, [items, query])

  const openDialog = () => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    setQuery('')
    setSelectedIndex(0)
    setIsOpen(true)
    dialog.showModal()
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  const closeDialog = () => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    }
    setIsOpen(false)
  }

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        if (dialogRef.current?.open) {
          closeDialog()
        } else {
          openDialog()
        }
      }
    }

    const handleToggleEvent = () => {
      if (dialogRef.current?.open) {
        closeDialog()
      } else {
        openDialog()
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)
    window.addEventListener('toggle-search', handleToggleEvent)

    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown)
      window.removeEventListener('toggle-search', handleToggleEvent)
    }
  }, [])

  // Safari fallback for closedby="any" light dismiss via pointer coordinates
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    let pressedOutside = false
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
    }

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
      }
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const scrollIntoView = (index: number) => {
    if (!listRef.current || filtered.length === 0) return
    const container = listRef.current
    const nodes = container.querySelectorAll('.command-item')
    const target = nodes[index % filtered.length] as HTMLElement | undefined
    if (target) {
      target.scrollIntoView({ block: 'nearest' })
    }
  }

  const handleSelect = (href: string) => {
    closeDialog()
    router.push(href)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = (selectedIndex + 1) % filtered.length
      setSelectedIndex(next)
      scrollIntoView(next)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = (selectedIndex - 1 + filtered.length) % filtered.length
      setSelectedIndex(next)
      scrollIntoView(next)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const selected = filtered[selectedIndex]
      if (selected) handleSelect(selected.href)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="cmd-dialog-title"
      onClose={() => setIsOpen(false)}
      onKeyDown={handleKeyDown}
      className="m-auto mt-[12vh] w-[min(92vw,38rem)] rounded-xl border border-border/80 bg-card text-foreground shadow-2xl p-0 overflow-hidden backdrop:bg-black/60"
    >
      <h1 id="cmd-dialog-title" className="visually-hidden">
        Search CodeRespite Tools, Guides, Suites, and Projects
      </h1>

      <div className="flex items-center gap-3 px-4 border-b border-border/40 h-12 bg-secondary/20">
        <Search className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
        <label htmlFor="cmd-search-input" className="visually-hidden">
          Search CodeRespite
        </label>
        <input
          id="cmd-search-input"
          ref={inputRef}
          type="search"
          placeholder="Search utilities, AI assistants, PDF/finance hubs, errors..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setSelectedIndex(0)
          }}
          className="w-full bg-transparent border-0 outline-none text-sm text-foreground placeholder-muted-foreground/60 h-full"
        />
        <button
          type="button"
          onClick={closeDialog}
          className="h-6 px-2 rounded border border-border/60 bg-muted font-mono text-[10px] font-medium text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
        >
          ESC
        </button>
      </div>

      <div className="visually-hidden" aria-live="polite">
        {isOpen ? `${filtered.length} matching results` : ''}
      </div>

      <div ref={listRef} className="max-h-[340px] overflow-y-auto p-2 space-y-1">
        {filtered.length > 0 ? (
          filtered.map((item, idx) => {
            const Icon = getCategoryIcon(item.category)
            const isSelected = idx === selectedIndex
            return (
              <button
                key={`${item.href}-${idx}`}
                type="button"
                onClick={() => handleSelect(item.href)}
                className={`command-item w-full text-left flex items-center justify-between gap-3 p-3 rounded-lg transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-secondary/40 text-muted-foreground'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`p-1.5 rounded bg-secondary/80 border border-border/20 shrink-0 ${
                      isSelected ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold truncate ${
                        isSelected ? 'text-foreground' : 'text-foreground/90'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border/40 font-semibold uppercase shrink-0 tracking-wider">
                  {item.category}
                </span>
              </button>
            )
          })
        ) : (
          <div className="py-12 text-center text-sm text-muted-foreground space-y-2">
            <Terminal className="h-6 w-6 mx-auto text-muted-foreground/40" aria-hidden="true" />
            <p>
              No results found for &quot;<span className="text-foreground">{query}</span>&quot;
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-4 py-2 border-t border-border/20 bg-secondary/10 text-[10px] text-muted-foreground">
        <div className="flex gap-4">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
        </div>
        <span>{items.length} indexed resources</span>
      </div>
    </dialog>
  )
}
