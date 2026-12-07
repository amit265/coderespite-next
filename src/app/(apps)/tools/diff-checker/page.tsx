import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { DiffCheckerClient } from '@/components/tools/impl/DiffCheckerClient'

export const metadata = getToolMetadata('diff-checker')

export default function DiffCheckerPage() {
  return (
    <ToolShellWrapper slug="diff-checker">
      <DiffCheckerClient />
    </ToolShellWrapper>
  )
}
