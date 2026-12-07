import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { JsonFormatterClient } from '@/components/tools/impl/JsonFormatterClient'

export const metadata = getToolMetadata('json-formatter')

export default function JSONFormatterPage() {
  return (
    <ToolShellWrapper slug="json-formatter">
      <JsonFormatterClient />
    </ToolShellWrapper>
  )
}
