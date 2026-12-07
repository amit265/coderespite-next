import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('code-explainer')
export default function Page() {
  return <AIShellWrapper slug="code-explainer" />
}
