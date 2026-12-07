import { getTemplateMetadata } from '@/lib/seo-routes'
import { TemplateShellWrapper } from '@/components/templates/TemplateShellWrapper'
import { StaticTemplateViewer } from '@/components/templates/TemplateClients'

export const metadata = getTemplateMetadata('docker-compose')

const DOCKER_CONTENT = [
  '# Store DB credentials & DATABASE_URL in a gitignored .env file',
  'services:',
  '  api:',
  '    build:',
  '      context: .',
  '      dockerfile: Dockerfile',
  '    restart: unless-stopped',
  '    ports:',
  '      - "3000:3000"',
  '    env_file:',
  '      - .env',
  '    environment:',
  '      NODE_ENV: production',
  '      POSTGRES_HOST: db',
  '      POSTGRES_PORT: "5432"',
  '      REDIS_URL: redis://redis:6379',
  '    depends_on:',
  '      db:',
  '        condition: service_healthy',
  '      redis:',
  '        condition: service_started',
  '',
  '  db:',
  '    image: postgres:16-alpine',
  '    restart: unless-stopped',
  '    env_file:',
  '      - .env',
  '    environment:',
  '      POSTGRES_USER: ${POSTGRES_USER:-app_user}',
  '      POSTGRES_DB: ${POSTGRES_DB:-app_db}',
  '    ports:',
  '      - "5432:5432"',
  '    volumes:',
  '      - postgres_data:/var/lib/postgresql/data',
  '    healthcheck:',
  '      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER:-app_user} -d ${POSTGRES_DB:-app_db}"]',
  '      interval: 5s',
  '      timeout: 5s',
  '      retries: 5',
  '',
  '  redis:',
  '    image: redis:7-alpine',
  '    restart: unless-stopped',
  '    ports:',
  '      - "6379:6379"',
  '    volumes:',
  '      - redis_data:/data',
  '',
  'volumes:',
  '  postgres_data:',
  '  redis_data:',
  '',
].join('\n')

export default function DockerComposeTemplatePage() {
  return (
    <TemplateShellWrapper slug="docker-compose">
      <StaticTemplateViewer
        slug="docker-compose"
        filename="docker-compose.yml"
        content={DOCKER_CONTENT}
      />
    </TemplateShellWrapper>
  )
}
