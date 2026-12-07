import { getTemplateMetadata } from '@/lib/seo-routes'
import { TemplateShellWrapper } from '@/components/templates/TemplateShellWrapper'
import { StaticTemplateViewer } from '@/components/templates/TemplateClients'

export const metadata = getTemplateMetadata('react-starter')

const REACT_STARTER = `'use client'

import { useEffect, useState } from 'react'

export interface UserProfile {
  id: string
  name: string
  role: string
  avatarUrl?: string
}

interface UserProfileCardProps {
  userId: string
  onLoaded?: (user: UserProfile) => void
}

export function UserProfileCard({ userId, onLoaded }: UserProfileCardProps) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProfile() {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch(\`/api/users/\${encodeURIComponent(userId)}\`, {
          signal: controller.signal,
        })
        if (!res.ok) {
          throw new Error(\`Request failed with status \${res.status}\`)
        }
        const data = (await res.json()) as UserProfile
        setUser(data)
        onLoaded?.(data)
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError(err instanceof Error ? err.message : 'Unable to load profile')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProfile()
    return () => controller.abort()
  }, [userId, onLoaded])

  if (loading) {
    return (
      <div role="status" className="p-4 rounded-xl border animate-pulse">
        Loading developer profile...
      </div>
    )
  }

  if (error || !user) {
    return (
      <div role="alert" className="p-4 rounded-xl border border-red-500/40 text-red-500 text-sm">
        {error ?? 'Profile not found.'}
      </div>
    )
  }

  return (
    <article className="p-5 rounded-xl border bg-card space-y-1">
      <h2 className="text-base font-semibold">{user.name}</h2>
      <p className="text-sm text-muted-foreground">{user.role}</p>
    </article>
  )
}
`

export default function ReactStarterTemplatePage() {
  return (
    <TemplateShellWrapper slug="react-starter">
      <StaticTemplateViewer
        slug="react-starter"
        filename="UserProfileCard.tsx"
        content={REACT_STARTER}
      />
    </TemplateShellWrapper>
  )
}
