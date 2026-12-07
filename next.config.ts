import type { NextConfig } from 'next'

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://coderespite.in').replace(/\/+$/, '')

const PROXY_SUITES = [
  {
    prefix: '/interview-coach-ai',
    origin: 'https://interview-coach-ai-nine.vercel.app/interview-coach-ai',
  },
  {
    prefix: '/converter-hub',
    origin: 'https://converter-hub-plum.vercel.app/converter-hub',
  },
  {
    prefix: '/finance-calculator-hub',
    origin: 'https://finance-calculator-hub-sooty.vercel.app/finance-calculator-hub',
  },
  {
    prefix: '/pdftoolkit',
    origin: 'https://pdf-toolkit-eight.vercel.app/pdftoolkit',
  },
  {
    prefix: '/ai-writing',
    origin: 'https://ai-writing-swart.vercel.app/ai-writing',
  },
] as const

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  async headers() {
    const proxyCanonicalHeaders = PROXY_SUITES.flatMap(({ prefix }) => [
      {
        source: prefix,
        headers: [{ key: 'Link', value: `<${siteUrl}${prefix}>; rel="canonical"` }],
      },
      {
        source: `${prefix}/:path*`,
        headers: [{ key: 'Link', value: `<${siteUrl}${prefix}/:path*>; rel="canonical"` }],
      },
    ])

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/projects/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      ...proxyCanonicalHeaders,
    ]
  },
  async rewrites() {
    return PROXY_SUITES.flatMap(({ prefix, origin }) => [
      {
        source: prefix,
        destination: origin,
      },
      {
        source: `${prefix}/:path*`,
        destination: `${origin}/:path*`,
      },
    ])
  },
}

export default nextConfig
