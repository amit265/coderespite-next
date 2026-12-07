import { buildPageMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GradientHeading } from '@/components/ui/GradientHeading'

export const metadata = buildPageMetadata({
  title: 'Terms of Service',
  description:
    'Terms of Service governing usage of CodeRespite developer utilities, AI coding assistants, templates, and educational documentation.',
  path: '/terms',
})

export default function TermsOfServicePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <Breadcrumbs items={[{ name: 'Terms of Service', href: '/terms' }]} />

      <header className="space-y-3 border-b border-border/40 pb-6">
        <GradientHeading as="h1" className="text-3xl sm:text-4xl">
          Terms of Service
        </GradientHeading>
        <p className="text-xs text-muted-foreground font-mono">
          Last updated: December 7, 2026
        </p>
      </header>

      <article className="prose prose-neutral dark:prose-invert max-w-none text-sm leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing CodeRespite (<code>coderespite.in</code>) and its associated developer tools, guides, templates, and web suites, you agree to use the platform lawfully and responsibly.
          </p>
        </section>

        <section className="space-y-2">
          <h2>2. Developer Utilities &amp; Generated Code</h2>
          <p>
            All utilities, boilerplates, SQL queries, regex patterns, and AI outputs are provided &quot;as is&quot; without warranty. You are responsible for reviewing, testing, and validating any generated code, security rules, or schemas before deploying them to production systems.
          </p>
        </section>

        <section className="space-y-2">
          <h2>3. Acceptable Use</h2>
          <p>
            Automated scraping that degrades service availability, abuse of rate-limited AI endpoints, or submission of unlawful content is prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2>4. Intellectual Property</h2>
          <p>
            Code snippets and templates generated for your projects may be used freely in personal or commercial applications. Platform branding, original articles, and curated site structure remain the property of CodeRespite.
          </p>
        </section>

        <section className="space-y-2">
          <h2>5. Contact</h2>
          <p>
            For questions regarding these terms, contact{' '}
            <a href="mailto:hello@coderespite.in">hello@coderespite.in</a>.
          </p>
        </section>
      </article>
    </div>
  )
}
