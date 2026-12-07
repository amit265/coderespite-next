import { getTemplateMetadata } from '@/lib/seo-routes'
import { TemplateShellWrapper } from '@/components/templates/TemplateShellWrapper'
import { GitHubProfileBuilderClient } from '@/components/templates/TemplateClients'

export const metadata = getTemplateMetadata('github-profile')

export default function GitHubProfileTemplatePage() {
  return (
    <TemplateShellWrapper slug="github-profile">
      <GitHubProfileBuilderClient />
    </TemplateShellWrapper>
  )
}
