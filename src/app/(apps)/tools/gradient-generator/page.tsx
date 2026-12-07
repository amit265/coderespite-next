import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { GradientGeneratorClient } from '@/components/tools/impl/GradientGeneratorClient'

export const metadata = getToolMetadata('gradient-generator')

export default function GradientGeneratorPage() {
  return (
    <ToolShellWrapper slug="gradient-generator">
      <GradientGeneratorClient />
    </ToolShellWrapper>
  )
}
