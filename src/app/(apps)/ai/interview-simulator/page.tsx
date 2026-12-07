import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('interview-simulator')
export default function Page() {
  return <AIShellWrapper slug="interview-simulator" />
}
