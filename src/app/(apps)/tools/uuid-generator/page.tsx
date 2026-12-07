import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { UuidGeneratorClient } from '@/components/tools/impl/UuidGeneratorClient'

export const metadata = getToolMetadata('uuid-generator')

export default function UUIDGeneratorPage() {
  return (
    <ToolShellWrapper slug="uuid-generator">
      <UuidGeneratorClient />
    </ToolShellWrapper>
  )
}
