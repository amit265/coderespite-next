'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import clsx from 'clsx'
import { Menu, X, Search, Terminal, ChevronDown } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { PROXIED_HUBS } from '@/lib/data/hubs-data'

const navItems = [
  { path: '/ai', name: 'AI Workspace' },
  { path: '/tools', name: 'Utilities' },
  { path: '/learn', name: 'Learning' },
  { path: '/debug', name: 'Debug' },
  { path: '/career', name: 'Career' },
  { path: '/projects', name: 'Projects' },
]

const extraRoutes = [
  { path: '/topics', name: 'Topic Ecosystems (14)' },
  { path: '/templates', name: 'Templates & Boilerplates' },
  { path: '/collections', name: 'Curated Collections' },
  { path: '/resources', name: 'Resource Library' },
  { path: '/apps', name: 'Mobile Apps' },
  { path: '/dashboard', name: 'Personal Cockpit' },
  { path: '/about', name: 'About CodeRespite' },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [suitesOpen, setSuitesOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-violet-500/10 group-hover:shadow-violet-500/20 transition-all duration-300">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent group-hover:from-violet-500 group-hover:to-indigo-500 transition-all duration-300">
            CodeRespite
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map(({ path, name }) => {
            const isActive = pathname.startsWith(path)
            return (
              <Link
                key={path}
                href={path}
                className={clsx(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'text-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/80'
                )}
              >
                {name}
              </Link>
            )
          })}

          <div
            className="relative"
            onMouseLeave={() => setSuitesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={suitesOpen}
              aria-controls="desktop-suites-menu"
              onClick={() => setSuitesOpen((prev) => !prev)}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/80 inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Suites &amp; Hubs</span>
              <ChevronDown
                className={clsx('h-3.5 w-3.5 transition-transform', suitesOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>

            {suitesOpen && (
              <div
                id="desktop-suites-menu"
                className="absolute left-0 top-full pt-2 w-80 z-50"
              >
                <div className="rounded-xl border border-border bg-card shadow-2xl p-3 space-y-3">
                  <div>
                    <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Specialized App Suites
                    </div>
                    <ul className="space-y-0.5">
                      {PROXIED_HUBS.map((hub) => (
                        <li key={hub.href}>
                          <Link
                            href={hub.href}
                            onClick={() => setSuitesOpen(false)}
                            className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs hover:bg-secondary transition-colors"
                          >
                            <span className="font-semibold text-foreground">{hub.title}</span>
                            <span className="text-[10px] text-primary font-mono">{hub.badge}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border/50 pt-2">
                    <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Platform Directories
                    </div>
                    <ul className="space-y-0.5">
                      {extraRoutes.map((item) => (
                        <li key={item.path}>
                          <Link
                            href={item.path}
                            onClick={() => setSuitesOpen(false)}
                            className="block px-2.5 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('toggle-search'))}
            className="h-9 px-3 rounded-lg border border-border/40 bg-card hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center gap-2 transition-all duration-200 shadow-sm cursor-pointer active:scale-95 text-xs"
            aria-label="Open search palette (Command+K)"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-0.5 rounded border border-border/60 bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              <span>⌘</span>K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden h-9 w-9 rounded-lg border border-border/40 bg-card hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-md max-h-[80vh] overflow-y-auto"
        >
          <nav aria-label="Mobile" className="flex flex-col p-4 gap-1">
            {navItems.map(({ path, name }) => {
              const isActive = pathname.startsWith(path)
              return (
                <Link
                  key={path}
                  href={path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={clsx(
                    'px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/80'
                  )}
                >
                  {name}
                </Link>
              )
            })}
            <div className="pt-3 mt-2 border-t border-border/40">
              <div className="px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                App Suites
              </div>
              {PROXIED_HUBS.map((hub) => (
                <Link
                  key={hub.href}
                  href={hub.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                >
                  {hub.title}
                </Link>
              ))}
            </div>
            <div className="pt-3 mt-2 border-t border-border/40">
              <div className="px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                More Directories
              </div>
              {extraRoutes.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}