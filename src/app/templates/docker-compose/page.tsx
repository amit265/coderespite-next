import { getTemplateMetadata } from '@/lib/seo-routes'
import { TemplateShellWrapper } from '@/components/templates/TemplateShellWrapper'
import { StaticTemplateViewer } from '@/components/templates/TemplateClients'

export const metadata = getTemplateMetadata('docker-compose')

const DOCKER_CONTENT = `services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://\${POSTGRES_USER:-app_user}:\${POSTGRES_PASSWORD}@db:5432/\${POSTGRES_DB:-app_db}
      REDIS_URL: redis://redis:6379
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started

  db:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: \${POSTGRES_USER:-app_user}
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?Set POSTGRES_PASSWORD in .env}
      POSTGRES_DB: \${POSTGRES_DB:-app_db}
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U \${POSTGRES_USER:-app_user} -d \${POSTGRES_DB:-app_db}"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
`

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
