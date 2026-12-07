import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { JwtDecoderClient } from '@/components/tools/impl/JwtDecoderClient'

export const metadata = getToolMetadata('jwt-decoder')

export default function JWTDecoderPage() {
  return (
    <ToolShellWrapper slug="jwt-decoder">
      <JwtDecoderClient />
    </ToolShellWrapper>
  )
}
