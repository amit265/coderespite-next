import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { RobotsTxtGeneratorClient } from '@/components/tools/impl/RobotsTxtGeneratorClient'

export const metadata = getToolMetadata('robots-txt-generator')

export default function RobotsTxtGeneratorPage() {
  return (
    <ToolShellWrapper slug="robots-txt-generator">
      <RobotsTxtGeneratorClient />
    </ToolShellWrapper>
  )
}
