import { analyticsAPI } from '../api/client';

const SESSION_KEY = 'rrpb_analytics_session';

const getSessionId = () => {
  try {
    return sessionStorage.getItem(SESSION_KEY) || '';
  } catch {
    return '';
  }
};

/**
 * Fire-and-forget conversion event for the admin analytics page.
 * Never blocks navigation and never throws.
 */
export function trackEvent(name, label = '') {
  try {
    analyticsAPI
      .recordEvent({
        name,
        label,
        path: `${window.location.pathname}${window.location.search}`,
        sessionId: getSessionId(),
      })
      .catch(() => {});
  } catch {
    /* analytics must never break the page */
  }
}
