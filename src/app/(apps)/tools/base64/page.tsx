import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { Base64Client } from '@/components/tools/impl/Base64Client'

export const metadata = getToolMetadata('base64')

export default function Base64Page() {
  return (
    <ToolShellWrapper slug="base64">
      <Base64Client />
    </ToolShellWrapper>
  )
}
