export type ConsentStatus = 'granted' | 'denied' | 'unset';

export type AnalyticsEventName =
  | 'page_view'
  | 'generate_lead'
  | 'cv_download'
  | 'project_view'
  | 'project_demo_click'
  | 'social_click'
  | 'language_change'
  | 'theme_change';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_STORAGE_KEY = 'mm_cookie_consent';
const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

let isInitialized = false;
let hasTrackedInitialPageView = false;

export function getStoredConsent(): ConsentStatus {
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'granted' || val === 'denied') return val;
  } catch {
    // ignore storage errors
  }
  return 'unset';
}

export function setStoredConsent(status: 'granted' | 'denied'): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // ignore storage errors
  }
}

function canTrack(): boolean {
  return (
    import.meta.env.PROD &&
    Boolean(MEASUREMENT_ID) &&
    getStoredConsent() === 'granted'
  );
}

/**
 * Loads Google Analytics 4 (gtag.js) asynchronously ONLY in production
 * and ONLY after explicit user consent (Basic Consent Mode).
 */
export function initAnalytics(): void {
  if (!import.meta.env.PROD || !MEASUREMENT_ID) return;
  if (getStoredConsent() !== 'granted') return;

  if (isInitialized) {
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }
    return;
  }

  isInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  // Disable advertising & personalization signals; grant analytics only
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    anonymize_ip: true,
  });

  if (!document.querySelector(`script[data-ga-id="${MEASUREMENT_ID}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
    script.setAttribute('data-ga-id', MEASUREMENT_ID);
    document.head.appendChild(script);
  }

  if (!hasTrackedInitialPageView) {
    hasTrackedInitialPageView = true;
    window.gtag('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname,
    });
  }
}

export function revokeAnalytics(): void {
  if (window.gtag) {
    window.gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (!canTrack() || !window.gtag) return;
  window.gtag('event', eventName, params);
}
