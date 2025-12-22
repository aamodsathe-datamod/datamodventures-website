export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window === 'undefined') return

  // Vercel Analytics
  if (window.va) {
    window.va('track', eventName, parameters)
  }

  // Custom analytics to your GCP database (future implementation)
  const customData = {
    event: eventName,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    userAgent: navigator.userAgent,
    ...parameters,
  }

  // Send to your custom endpoint when implemented
  fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(customData),
  }).catch(() => {
    // Silently fail - analytics shouldn't break the site
  })
}

declare global {
  interface Window {
    va?: (action: string, ...args: any[]) => void
  }
}