import { getTemplateMetadata } from '@/lib/seo-routes'
import { TemplateShellWrapper } from '@/components/templates/TemplateShellWrapper'
import { StaticTemplateViewer } from '@/components/templates/TemplateClients'

export const metadata = getTemplateMetadata('readme-template')

const README_CONTENT = `# Project Name

> Crisp one-sentence description explaining what this project builds and who it helps.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6.svg)](https://www.typescriptlang.org/)

## Highlights

- Fast local developer experience with strict TypeScript checks
- Accessible UI primitives with zero third-party tracking bloat
- Ready for production deployment on Vercel, Docker, or Node.js

## Prerequisites

- Node.js 20+
- npm, pnpm, or yarn

## Quick Start

\`\`\`bash
# 1. Clone the repository
git clone https://github.com/username/project-name.git
cd project-name

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local

# 4. Start local development server
npm run dev
\`\`\`

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| \`DATABASE_URL\` | Yes | PostgreSQL connection string |
| \`NEXT_PUBLIC_SITE_URL\` | Yes | Canonical public URL |

## Project Structure

\`\`\`
src/
  app/         # Routes and server handlers
  components/  # Reusable UI components
  lib/         # Utilities, types, and schemas
\`\`\`

## License

MIT — see [LICENSE](LICENSE) for full details.
`

export default function ReadmeTemplatePage() {
  return (
    <TemplateShellWrapper slug="readme-template">
      <StaticTemplateViewer slug="readme-template" filename="README.md" content={README_CONTENT} />
    </TemplateShellWrapper>
  )
}
