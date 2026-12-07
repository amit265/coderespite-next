import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { HtmlPreviewClient } from '@/components/tools/impl/HtmlPreviewClient'

export const metadata = getToolMetadata('html-preview')

export default function HTMLPreviewPage() {
  return (
    <ToolShellWrapper slug="html-preview">
      <HtmlPreviewClient />
    </ToolShellWrapper>
  )
}
