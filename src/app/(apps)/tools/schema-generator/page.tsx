import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { SchemaGeneratorClient } from '@/components/tools/impl/SchemaGeneratorClient'

export const metadata = getToolMetadata('schema-generator')

export default function SchemaGeneratorPage() {
  return (
    <ToolShellWrapper slug="schema-generator">
      <SchemaGeneratorClient />
    </ToolShellWrapper>
  )
}
