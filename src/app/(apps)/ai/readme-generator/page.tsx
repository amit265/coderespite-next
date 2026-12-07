import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('readme-generator')
export default function Page() {
  return <AIShellWrapper slug="readme-generator" />
}
