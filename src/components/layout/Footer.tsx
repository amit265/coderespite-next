import { Github, Twitter, Mail, Terminal } from 'lucide-react'
import Link from 'next/link'
import { PROXIED_HUBS } from '@/lib/data/hubs-data'
import { siteConfig } from '@/lib/seo'

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/30 mt-24 py-12 md:py-16 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10">
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <span className="font-bold text-base tracking-tight">CodeRespite</span>
            </Link>
            <p className="text-muted-foreground text-xs leading-relaxed">
              High-speed developer utilities, AI assistants, learning pathways, and debugging manuals built for daily engineering workflows.
            </p>
            <div className="flex gap-4">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-1"
                aria-label="CodeRespite on GitHub"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-1"
                aria-label="CodeRespite on X (Twitter)"
              >
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-muted-foreground hover:text-primary transition-colors p-1"
                aria-label="Email CodeRespite"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-semibold text-xs uppercase tracking-widest text-foreground/80">
              Core Pillars
            </h2>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link href="/tools" className="hover:text-primary transition-colors">Developer Utilities (26)</Link></li>
              <li><Link href="/ai" className="hover:text-primary transition-colors">AI Workspace (16)</Link></li>
              <li><Link href="/learn" className="hover:text-primary transition-colors">Learning Hub</Link></li>
              <li><Link href="/debug" className="hover:text-primary transition-colors">Debug Hub</Link></li>
              <li><Link href="/apps" className="hover:text-primary transition-colors">Mobile Apps</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-semibold text-xs uppercase tracking-widest text-foreground/80">
              App Suites
            </h2>
            <ul className="space-y-2 text-xs text-muted-foreground">
              {PROXIED_HUBS.map((hub) => (
                <li key={hub.href}>
                  <Link href={hub.href} className="hover:text-primary transition-colors">
                    {hub.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-semibold text-xs uppercase tracking-widest text-foreground/80">
              Topics &amp; Packs
            </h2>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link href="/topics" className="hover:text-primary transition-colors">All Topics (14)</Link></li>
              <li><Link href="/topic/react" className="hover:text-primary transition-colors">React Ecosystem</Link></li>
              <li><Link href="/topic/nextjs" className="hover:text-primary transition-colors">Next.js Ecosystem</Link></li>
              <li><Link href="/collections" className="hover:text-primary transition-colors">Curated Collections</Link></li>
              <li><Link href="/templates" className="hover:text-primary transition-colors">Templates &amp; Boilerplates</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-semibold text-xs uppercase tracking-widest text-foreground/80">
              Career &amp; Site
            </h2>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link href="/career" className="hover:text-primary transition-colors">Career Center</Link></li>
              <li><Link href="/resources" className="hover:text-primary transition-colors">Resource Library</Link></li>
              <li><Link href="/projects" className="hover:text-primary transition-colors">Projects Archive (80)</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About CodeRespite</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-primary transition-colors">XML Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CodeRespite. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <a href="/feed.xml" className="hover:text-primary transition-colors">
              RSS Feed
            </a>
            <a href="/llms.txt" className="hover:text-primary transition-colors">
              llms.txt
            </a>
            <Link href="/notes" className="hover:text-primary transition-colors">
              Notebook
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}