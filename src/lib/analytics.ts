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
