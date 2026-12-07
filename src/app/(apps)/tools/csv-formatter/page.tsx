import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { CsvFormatterClient } from '@/components/tools/impl/CsvFormatterClient'

export const metadata = getToolMetadata('csv-formatter')

export default function CSVFormatterPage() {
  return (
    <ToolShellWrapper slug="csv-formatter">
      <CsvFormatterClient />
    </ToolShellWrapper>
  )
}
