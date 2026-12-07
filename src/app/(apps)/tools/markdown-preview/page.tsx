import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { MarkdownPreviewClient } from '@/components/tools/impl/MarkdownPreviewClient'

export const metadata = getToolMetadata('markdown-preview')

export default function MarkdownPreviewPage() {
  return (
    <ToolShellWrapper slug="markdown-preview">
      <MarkdownPreviewClient />
    </ToolShellWrapper>
  )
}
