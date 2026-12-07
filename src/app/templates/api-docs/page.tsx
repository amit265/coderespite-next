import { getTemplateMetadata } from '@/lib/seo-routes'
import { TemplateShellWrapper } from '@/components/templates/TemplateShellWrapper'
import { ApiDocsTemplateBuilderClient } from '@/components/templates/TemplateClients'

export const metadata = getTemplateMetadata('api-docs')

export default function ApiDocsTemplatePage() {
  return (
    <TemplateShellWrapper slug="api-docs">
      <ApiDocsTemplateBuilderClient />
    </TemplateShellWrapper>
  )
}
