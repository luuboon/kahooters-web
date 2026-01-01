 

export function trackEvent(
  category: string,
  action: string,
  label?: string,
  value?: number
) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

export function trackGameEvent(event: string, data?: any) {
  trackEvent('game', event, undefined, undefined)
  console.log(`Game Event: ${event}`, data)
}

export function trackError(error: string, context?: any) {
  trackEvent('error', error, undefined, undefined)
  console.error(`Error: ${error}`, context)
}
declare global {
  interface Window {
    gtag?: (command: string, action: string, data: any) => void
  }
}
