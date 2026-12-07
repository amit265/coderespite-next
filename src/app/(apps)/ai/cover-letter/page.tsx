import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('cover-letter')
export default function Page() {
  return <AIShellWrapper slug="cover-letter" />
}
