import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { SitemapGeneratorClient } from '@/components/tools/impl/SitemapGeneratorClient'

export const metadata = getToolMetadata('sitemap-generator')

export default function SitemapGeneratorPage() {
  return (
    <ToolShellWrapper slug="sitemap-generator">
      <SitemapGeneratorClient />
    </ToolShellWrapper>
  )
}
