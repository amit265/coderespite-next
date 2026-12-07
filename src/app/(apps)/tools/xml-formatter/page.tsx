import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { XmlFormatterClient } from '@/components/tools/impl/XmlFormatterClient'

export const metadata = getToolMetadata('xml-formatter')

export default function XMLFormatterPage() {
  return (
    <ToolShellWrapper slug="xml-formatter">
      <XmlFormatterClient />
    </ToolShellWrapper>
  )
}
