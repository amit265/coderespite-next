import type { Metadata } from 'next'

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://coderespite.in'
const normalizedUrl = rawUrl.replace(/\/+$/, '')

export const siteConfig = {
  title: 'CodeRespite',
  tagline: 'Developer Utilities, AI Workspace, Learning & Debug Hub',
  description:
    'A high-speed developer cockpit with 26+ offline browser utilities, 16 AI coding assistants, structured learning tracks, debugging manuals, templates, and productivity suites.',
  url: normalizedUrl,
  author: 'Amit',
  email: 'hello@coderespite.in',
  links: {
    twitter: 'https://x.com/amit_265',
    github: 'https://github.com/amit265',
    playStore:
      'https://play.google.com/store/apps/details?id=com.mindcraftlearning.coderespite',
  },
  ogImage: `${normalizedUrl}/og-image.png`,
}

export type SiteConfig = typeof siteConfig

export interface PageMetadataInput {
  title: string
  description: string
  path: string
  keywords?: string[]
  type?: 'website' | 'article'
  publishedTime?: string
  image?: string
  noIndex?: boolean
  absoluteTitle?: boolean
  useRouteOgImage?: boolean
}

export function absoluteUrl(path: string): string {
  if (!path || path === '/') return siteConfig.url
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${siteConfig.url}${cleanPath}`
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = 'website',
  publishedTime,
  image,
  noIndex = false,
  absoluteTitle = false,
  useRouteOgImage = false,
}: PageMetadataInput): Metadata {
  const canonicalUrl = absoluteUrl(path)
  const ogImg = image || siteConfig.ogImage
  const socialTitle = absoluteTitle ? title : `${title} | ${siteConfig.title}`

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [
      ...keywords,
      'CodeRespite',
      'Developer Tools',
      'Software Engineering',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large',
            'max-video-preview': -1,
          },
        },
    openGraph: {
      type,
      locale: 'en_US',
      url: canonicalUrl,
      title: socialTitle,
      description,
      siteName: siteConfig.title,
      ...(publishedTime ? { publishedTime } : {}),
      ...(!useRouteOgImage
        ? {
            images: [
              {
                url: ogImg,
                width: 1200,
                height: 630,
                alt: `${title} — ${siteConfig.title}`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      ...(!useRouteOgImage ? { images: [ogImg] } : {}),
      creator: '@amit_265',
    },
  }
}
