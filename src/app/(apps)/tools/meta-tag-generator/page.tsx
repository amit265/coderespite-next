import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { MetaTagGeneratorClient } from '@/components/tools/impl/MetaTagGeneratorClient'

export const metadata = getToolMetadata('meta-tag-generator')

export default function MetaTagGeneratorPage() {
  return (
    <ToolShellWrapper slug="meta-tag-generator">
      <MetaTagGeneratorClient />
    </ToolShellWrapper>
  )
}
