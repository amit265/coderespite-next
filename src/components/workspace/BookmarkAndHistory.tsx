'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { Bookmark, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { analytics } from '@/lib/analytics'

export interface BookmarkEntry {
  title: string
  href: string
}

const BOOKMARKS_KEY = 'coderespite_bookmarks_v2'
const HISTORY_KEY = 'coderespite_history_v2'
const BOOKMARKS_SYNC_EVENT = 'coderespite-bookmarks-updated'

export function readStoredBookmarks(): BookmarkEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const rawV2 = localStorage.getItem(BOOKMARKS_KEY)
    if (rawV2) {
      return JSON.parse(rawV2) as BookmarkEntry[]
    }
    const legacy = localStorage.getItem('coderespite_bookmarks')
    if (legacy) {
      const titles = JSON.parse(legacy) as string[]
      return titles.map((t) => ({ title: t, href: '/tools' }))
    }
  } catch {
    return []
  }
  return []
}

export function readStoredHistory(): BookmarkEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const rawV2 = localStorage.getItem(HISTORY_KEY)
    if (rawV2) {
      return JSON.parse(rawV2) as BookmarkEntry[]
    }
  } catch {
    return []
  }
  return []
}

export function HistoryTracker({ title, href }: { title: string; href: string }) {
  useEffect(() => {
    try {
      const existing = readStoredHistory().filter((item) => item.href !== href)
      const next = [{ title, href }, ...existing].slice(0, 15)
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
      analytics.trackEvent('page_view_resource', { title, href })
    } catch {
      // Ignore storage quota or private mode issues
    }
  }, [title, href])

  return null
}

function subscribeBookmarks(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(BOOKMARKS_SYNC_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(BOOKMARKS_SYNC_EVENT, callback)
  }
}

export function BookmarkButton({ title, href }: { title: string; href: string }) {
  const saved = useSyncExternalStore(
    subscribeBookmarks,
    () => readStoredBookmarks().some((item) => item.href === href),
    () => false
  )

  const handleToggle = () => {
    const list = readStoredBookmarks()
    const exists = list.some((item) => item.href === href)
    const next = exists
      ? list.filter((item) => item.href !== href)
      : [{ title, href }, ...list]

    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next))
      window.dispatchEvent(new CustomEvent(BOOKMARKS_SYNC_EVENT))
      analytics.trackEvent('bookmark_toggle', {
        title,
        href,
        action: exists ? 'removed' : 'added',
      })
    } catch {
      // Ignore storage failures
    }
  }

  return (
    <Button
      type="button"
      variant={saved ? 'secondary' : 'outline'}
      size="sm"
      onClick={handleToggle}
      aria-pressed={saved}
      className="h-8 text-xs gap-1.5"
    >
      {saved ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
          <span>Bookmarked</span>
        </>
      ) : (
        <>
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Save to Cockpit</span>
        </>
      )}
    </Button>
  )
}
