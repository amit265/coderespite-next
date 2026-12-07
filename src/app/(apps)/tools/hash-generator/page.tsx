import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { HashGeneratorClient } from '@/components/tools/impl/HashGeneratorClient'

export const metadata = getToolMetadata('hash-generator')

export default function HashGeneratorPage() {
  return (
    <ToolShellWrapper slug="hash-generator">
      <HashGeneratorClient />
    </ToolShellWrapper>
  )
}
