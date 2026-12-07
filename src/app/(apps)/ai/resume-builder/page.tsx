import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('resume-builder')
export default function Page() {
  return <AIShellWrapper slug="resume-builder" />
}
