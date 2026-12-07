'use client'

import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import { useSyncExternalStore } from 'react'

const emptySubscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-9 rounded-lg border border-border/40 bg-secondary/50"
      />
    )
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="relative h-9 w-9 rounded-lg border border-border/40 bg-card hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-yellow-500" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px] text-indigo-600" aria-hidden="true" />
      )}
    </button>
  )
}
