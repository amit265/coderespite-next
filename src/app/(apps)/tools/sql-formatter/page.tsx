import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { SqlFormatterClient } from '@/components/tools/impl/SqlFormatterClient'

export const metadata = getToolMetadata('sql-formatter')

export default function SQLFormatterPage() {
  return (
    <ToolShellWrapper slug="sql-formatter">
      <SqlFormatterClient />
    </ToolShellWrapper>
  )
}
