import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { CronGeneratorClient } from '@/components/tools/impl/CronGeneratorClient'

export const metadata = getToolMetadata('cron-generator')

export default function CronGeneratorPage() {
  return (
    <ToolShellWrapper slug="cron-generator">
      <CronGeneratorClient />
    </ToolShellWrapper>
  )
}
