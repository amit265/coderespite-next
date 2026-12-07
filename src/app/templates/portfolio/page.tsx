import { getTemplateMetadata } from '@/lib/seo-routes'
import { TemplateShellWrapper } from '@/components/templates/TemplateShellWrapper'
import { PortfolioTemplateBuilderClient } from '@/components/templates/TemplateClients'

export const metadata = getTemplateMetadata('portfolio')

export default function PortfolioTemplatePage() {
  return (
    <TemplateShellWrapper slug="portfolio">
      <PortfolioTemplateBuilderClient />
    </TemplateShellWrapper>
  )
}
