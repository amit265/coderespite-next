import { buildPageMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GradientHeading } from '@/components/ui/GradientHeading'

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Learn how CodeRespite handles local browser utilities, optional AI API keys (BYOK), localStorage cockpit data, and privacy-respecting analytics.',
  path: '/privacy',
})

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <Breadcrumbs items={[{ name: 'Privacy Policy', href: '/privacy' }]} />

      <header className="space-y-3 border-b border-border/40 pb-6">
        <GradientHeading as="h1" className="text-3xl sm:text-4xl">
          Privacy Policy
        </GradientHeading>
        <p className="text-xs text-muted-foreground font-mono">
          Last updated: December 7, 2026
        </p>
      </header>

      <article className="prose prose-neutral dark:prose-invert max-w-none text-sm leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2>1. Local-First Browser Utilities</h2>
          <p>
            Developer utilities under <code>/tools</code> (including JSON formatting, JWT decoding, hashing, password generation, QR encoding, Base64, diff checking, and image compression) run locally inside your browser. Inputs pasted into these utilities are not transmitted to CodeRespite backend databases.
          </p>
        </section>

        <section className="space-y-2">
          <h2>2. AI Workspace &amp; API Keys (BYOK)</h2>
          <p>
            When using AI Workspace tools under <code>/ai</code>, you may either supply your own Groq API key (stored exclusively in your browser&apos;s <code>localStorage</code>) or submit prompts to our stateless serverless route when server inference is enabled. Prompts are forwarded solely to generate your requested output and are not retained by CodeRespite.
          </p>
        </section>

        <section className="space-y-2">
          <h2>3. Browser Storage &amp; Preferences</h2>
          <p>
            Bookmarks, recently visited tools, quiz progress, and UI theme/tab preferences are saved locally in your browser via <code>localStorage</code>. You can clear this data at any time from <code>/dashboard</code> or your browser settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2>4. Analytics</h2>
          <p>
            We use privacy-conscious Vercel Analytics (and optional aggregated Google Analytics when configured) to understand page traffic and tool reliability. No sensitive developer payloads or source code inputs are logged to analytics events.
          </p>
        </section>

        <section className="space-y-2">
          <h2>5. Contact</h2>
          <p>
            Questions about this policy can be sent to{' '}
            <a href="mailto:hello@coderespite.in">hello@coderespite.in</a>.
          </p>
        </section>
      </article>
    </div>
  )
}
