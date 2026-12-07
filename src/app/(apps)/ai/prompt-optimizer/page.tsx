import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('prompt-optimizer')
export default function Page() {
  return <AIShellWrapper slug="prompt-optimizer" />
}
