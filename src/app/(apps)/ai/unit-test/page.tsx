import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('unit-test')
export default function Page() {
  return <AIShellWrapper slug="unit-test" />
}
