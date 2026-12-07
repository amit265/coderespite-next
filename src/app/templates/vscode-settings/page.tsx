import { getTemplateMetadata } from '@/lib/seo-routes'
import { TemplateShellWrapper } from '@/components/templates/TemplateShellWrapper'
import { StaticTemplateViewer } from '@/components/templates/TemplateClients'

export const metadata = getTemplateMetadata('vscode-settings')

const VSCODE_SETTINGS = `{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "files.exclude": {
    "**/.git": true,
    "**/.DS_Store": true,
    "**/node_modules": true,
    "**/.next": true
  },
  "search.exclude": {
    "**/node_modules": true,
    "**/.next": true
  },
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "typescript.tsdk": "node_modules/typescript/lib"
}
`

export default function VsCodeSettingsPage() {
  return (
    <TemplateShellWrapper slug="vscode-settings">
      <StaticTemplateViewer
        slug="vscode-settings"
        filename=".vscode/settings.json"
        content={VSCODE_SETTINGS}
      />
    </TemplateShellWrapper>
  )
}
