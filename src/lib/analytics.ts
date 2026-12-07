import { track } from '@vercel/analytics'

export type AnalyticsParams = Record<string, string | number | boolean | undefined>

export interface UserProperties {
  theme?: 'dark' | 'light' | 'system'
  device?: string
  browser?: string
  language?: string
  preferredTech?: string
}

type GtagWindow = Window & {
  gtag?: (command: string, target: string, params?: AnalyticsParams | UserProperties) => void
}

class AnalyticsManager {
  public trackEvent(eventName: string, params?: AnalyticsParams) {
    if (typeof window === 'undefined') return

    const cleanName = eventName.toLowerCase().replace(/\s+/g, '_')

    if (process.env.NODE_ENV === 'development') {
      console.log(`[Analytics Event] ${cleanName}:`, params || {})
    }

    const win = window as GtagWindow
    if (typeof win.gtag === 'function') {
      win.gtag('event', cleanName, params)
    }

    try {
      if (params) {
        const cleanProps: Record<string, string | number | boolean> = {}
        for (const [k, v] of Object.entries(params)) {
          if (v !== undefined) cleanProps[k] = v
        }
        track(cleanName, cleanProps)
      } else {
        track(cleanName)
      }
    } catch {
      // Never block user interactions on analytics failures
    }
  }

  public setUserProperties(properties: UserProperties) {
    if (typeof window === 'undefined') return

    const win = window as GtagWindow
    if (typeof win.gtag === 'function') {
      win.gtag('set', 'user_properties', properties)
    }
  }
}

export const analytics = new AnalyticsManager()
