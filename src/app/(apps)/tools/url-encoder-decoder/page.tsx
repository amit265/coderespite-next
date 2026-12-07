import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { UrlEncoderClient } from '@/components/tools/impl/UrlEncoderClient'

export const metadata = getToolMetadata('url-encoder-decoder')

export default function URLEncoderDecoderPage() {
  return (
    <ToolShellWrapper slug="url-encoder-decoder">
      <UrlEncoderClient />
    </ToolShellWrapper>
  )
}
