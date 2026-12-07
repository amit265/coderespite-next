import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { TimestampClient } from '@/components/tools/impl/TimestampClient'

export const metadata = getToolMetadata('timestamp')

export default function TimestampPage() {
  return (
    <ToolShellWrapper slug="timestamp">
      <TimestampClient />
    </ToolShellWrapper>
  )
}
