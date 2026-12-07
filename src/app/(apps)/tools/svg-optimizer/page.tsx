import { ToolShellWrapper } from '@/components/tools/ToolShellWrapper'
import { getToolMetadata } from '@/lib/seo-routes'
import { SvgOptimizerClient } from '@/components/tools/impl/SvgOptimizerClient'

export const metadata = getToolMetadata('svg-optimizer')

export default function SVGOptimizerPage() {
  return (
    <ToolShellWrapper slug="svg-optimizer">
      <SvgOptimizerClient />
    </ToolShellWrapper>
  )
}
