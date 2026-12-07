import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { ImageCompressorClient } from '@/components/tools/impl/ImageCompressorClient'

export const metadata = getToolMetadata('image-compressor')

export default function ImageCompressorPage() {
  return (
    <ToolShellWrapper slug="image-compressor">
      <ImageCompressorClient />
    </ToolShellWrapper>
  )
}
