import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { YamlFormatterClient } from '@/components/tools/impl/YamlFormatterClient'

export const metadata = getToolMetadata('yaml-formatter')

export default function YAMLFormatterPage() {
  return (
    <ToolShellWrapper slug="yaml-formatter">
      <YamlFormatterClient />
    </ToolShellWrapper>
  )
}
