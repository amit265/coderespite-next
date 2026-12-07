import { AIShellWrapper } from '@/components/ai/AIShellWrapper'
import { getAIMetadata } from '@/lib/seo-routes'

export const metadata = getAIMetadata('sql-generator')
export default function Page() {
  return <AIShellWrapper slug="sql-generator" />
}
