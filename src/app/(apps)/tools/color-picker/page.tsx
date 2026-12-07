import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { ColorPickerClient } from '@/components/tools/impl/ColorPickerClient'

export const metadata = getToolMetadata('color-picker')

export default function ColorPickerPage() {
  return (
    <ToolShellWrapper slug="color-picker">
      <ColorPickerClient />
    </ToolShellWrapper>
  )
}
