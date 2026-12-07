import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { DashboardClient } from '@/components/workspace/DashboardClient'
import { buildPageMetadata } from '@/lib/seo'
import { User } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Personal Cockpit Dashboard',
  description:
    'Manage saved bookmarks, recently used tools, theme preferences, and optional Groq BYOK API credentials locally.',
  path: '/dashboard',
  noIndex: true,
})

export default function UserDashboardPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Cockpit Dashboard', href: '/dashboard' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold">
          <User className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Developer Workspace Cockpit</span>
        </div>
        <GradientHeading as="h1">Personal Cockpit</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Manage saved developer tools, inspect your automatic visit history, switch theme defaults, and optionally configure your Groq BYOK API key locally.
        </p>
      </header>

      <DashboardClient />
    </div>
  )
}
