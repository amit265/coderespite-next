import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('performance-review')
export default function Page() {
  return <AIShellWrapper slug="performance-review" />
}
