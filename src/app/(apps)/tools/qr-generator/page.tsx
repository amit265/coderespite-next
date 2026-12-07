import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { QrGeneratorClient } from '@/components/tools/impl/QrGeneratorClient'

export const metadata = getToolMetadata('qr-generator')

export default function QRGeneratorPage() {
  return (
    <ToolShellWrapper slug="qr-generator">
      <QrGeneratorClient />
    </ToolShellWrapper>
  )
}
