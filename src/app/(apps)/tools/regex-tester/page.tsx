import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { RegexTesterClient } from '@/components/tools/impl/RegexTesterClient'

export const metadata = getToolMetadata('regex-tester')

export default function RegexTesterPage() {
  return (
    <ToolShellWrapper slug="regex-tester">
      <RegexTesterClient />
    </ToolShellWrapper>
  )
}
