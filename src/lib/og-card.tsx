import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }

export function renderOgCard({
  title,
  eyebrow,
  subtitle,
  accentHex = '#8b5cf6',
}: {
  title: string
  eyebrow: string
  subtitle?: string
  accentHex?: string
}) {
  const safeTitle = title.length > 78 ? `${title.slice(0, 75)}...` : title
  const safeSubtitle =
    subtitle && subtitle.length > 135 ? `${subtitle.slice(0, 132)}...` : subtitle

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'linear-gradient(135deg, #09090b 0%, #111827 55%, #1e1b4b 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 20px',
              borderRadius: '999px',
              border: `1px solid ${accentHex}66`,
              background: `${accentHex}22`,
              color: '#e2e8f0',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#a78bfa',
            }}
          >
            CodeRespite
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: safeTitle.length > 48 ? '48px' : '58px',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: '#ffffff',
            }}
          >
            {safeTitle}
          </div>
          {safeSubtitle && (
            <div
              style={{
                fontSize: '24px',
                lineHeight: 1.45,
                color: '#cbd5e1',
              }}
            >
              {safeSubtitle}
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.25)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#94a3b8',
          }}
        >
          <span>coderespite.in</span>
          <span>Free Developer Utilities • Guides • AI Workspace</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  )
}
