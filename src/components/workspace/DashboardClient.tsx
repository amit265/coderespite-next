'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Bookmark,
  History,
  Settings,
  ExternalLink,
  Key,
  Check,
  Trash2,
} from 'lucide-react'
import {
  readStoredBookmarks,
  readStoredHistory,
  type BookmarkEntry,
} from '@/components/workspace/BookmarkAndHistory'

const BOOKMARKS_KEY = 'coderespite_bookmarks_v2'
const HISTORY_KEY = 'coderespite_history_v2'
const INDENT_KEY = 'coderespite_tab_indent'
const GROQ_KEY = 'coderespite_groq_api_key'

export function DashboardClient() {
  const { theme, setTheme } = useTheme()
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>([])
  const [history, setHistory] = useState<BookmarkEntry[]>([])
  const [tabIndent, setTabIndent] = useState('2')
  const [groqKey, setGroqKey] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)

  useEffect(() => {
    const load = () => {
      const b = readStoredBookmarks()
      if (b.length > 0) {
        setBookmarks(b)
      } else {
        const defaults: BookmarkEntry[] = [
          { title: 'JSON Formatter & Validator', href: '/tools/json-formatter' },
          { title: 'JWT Decoder & Inspector', href: '/tools/jwt-decoder' },
          { title: 'AI Code Explainer & Reviewer', href: '/ai/code-explainer' },
        ]
        setBookmarks(defaults)
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(defaults))
      }

      setHistory(readStoredHistory())
      setTabIndent(localStorage.getItem(INDENT_KEY) || '2')
      setGroqKey(localStorage.getItem(GROQ_KEY) || '')
    }
    const frame = requestAnimationFrame(load)
    return () => cancelAnimationFrame(frame)
  }, [])

  const handleClearHistory = () => {
    localStorage.removeItem(HISTORY_KEY)
    setHistory([])
  }

  const handleRemoveBookmark = (href: string) => {
    const updated = bookmarks.filter((b) => b.href !== href)
    setBookmarks(updated)
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated))
  }

  const handleSavePrefs = () => {
    localStorage.setItem(INDENT_KEY, tabIndent)
    if (groqKey.trim()) {
      localStorage.setItem(GROQ_KEY, groqKey.trim())
    } else {
      localStorage.removeItem(GROQ_KEY)
    }
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2000)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8 space-y-6">
        <Card>
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-violet-500" aria-hidden="true" />
              Saved Tools &amp; Guides ({bookmarks.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5 font-mono text-xs">
            {bookmarks.length > 0 ? (
              bookmarks.map((bookmark) => (
                <div
                  key={bookmark.href}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-secondary/25 border border-border/40"
                >
                  <Link
                    href={bookmark.href}
                    className="text-foreground hover:text-primary font-semibold truncate"
                  >
                    {bookmark.title}
                  </Link>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link href={bookmark.href}>
                      <Button variant="ghost" size="sm" className="h-7 text-[11px] px-2">
                        Open <ExternalLink className="ml-1 h-3 w-3" aria-hidden="true" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-[11px] text-destructive hover:bg-destructive/10 px-2"
                      onClick={() => handleRemoveBookmark(bookmark.href)}
                      aria-label={`Remove ${bookmark.title} from bookmarks`}
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-6">
                No bookmarks yet. Click &quot;Save to Cockpit&quot; on any tool or assistant page.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <History className="h-4 w-4 text-blue-500" aria-hidden="true" />
              Recently Visited ({history.length})
            </CardTitle>
            {history.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-[11px] text-destructive px-2"
                onClick={handleClearHistory}
              >
                Clear History
              </Button>
            )}
          </CardHeader>
          <CardContent className="p-4 space-y-2.5 font-mono text-xs">
            {history.length > 0 ? (
              history.map((entry) => (
                <div
                  key={entry.href}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-secondary/25 border border-border/40"
                >
                  <div className="min-w-0">
                    <div className="text-foreground font-medium truncate">{entry.title}</div>
                    <div className="text-[11px] text-muted-foreground truncate">{entry.href}</div>
                  </div>
                  <Link href={entry.href} className="shrink-0">
                    <Button variant="ghost" size="sm" className="h-7 text-[11px] flex items-center gap-1">
                      Visit <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-6">
                History automatically logs tools and AI assistants you visit.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <Card>
          <CardHeader className="py-3.5 border-b border-border/40 bg-secondary/15">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Settings className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Workbench Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4 text-xs font-mono">
            <div className="space-y-1.5">
              <label htmlFor="pref-theme" className="text-muted-foreground font-bold uppercase tracking-wider block">
                Active Theme Mode
              </label>
              <select
                id="pref-theme"
                value={theme || 'dark'}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-border bg-card outline-none"
              >
                <option value="dark">Obsidian Dark</option>
                <option value="light">Paper Light</option>
                <option value="system">System Preference</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pref-indent" className="text-muted-foreground font-bold uppercase tracking-wider block">
                Default Tab Indent
              </label>
              <select
                id="pref-indent"
                value={tabIndent}
                onChange={(e) => setTabIndent(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-border bg-card outline-none"
              >
                <option value="2">2 Spaces (Standard)</option>
                <option value="4">4 Spaces</option>
              </select>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-border/40">
              <label htmlFor="pref-groq" className="text-muted-foreground font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Key className="h-3.5 w-3.5 text-violet-700 dark:text-violet-400" aria-hidden="true" />
                Groq API Key (Optional BYOK)
              </label>
              <input
                id="pref-groq"
                type="password"
                value={groqKey}
                onChange={(e) => setGroqKey(e.target.value)}
                placeholder="gsk_..."
                className="w-full h-9 px-2.5 rounded-lg border border-border bg-card outline-none"
              />
              <p className="text-[11px] font-sans text-muted-foreground leading-relaxed">
                Stored only in browser localStorage for unlimited Llama 3.3 70B AI Workspace runs.
              </p>
            </div>

            <Button onClick={handleSavePrefs} size="sm" className="w-full">
              {savedNotice ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500 dark:text-emerald-300" aria-hidden="true" />
                  <span>Preferences Saved</span>
                </>
              ) : (
                <span>Save Preferences</span>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
