import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { PasswordGeneratorClient } from '@/components/tools/impl/PasswordGeneratorClient'

export const metadata = getToolMetadata('password-generator')

export default function PasswordGeneratorPage() {
  return (
    <ToolShellWrapper slug="password-generator">
      <PasswordGeneratorClient />
    </ToolShellWrapper>
  )
}
