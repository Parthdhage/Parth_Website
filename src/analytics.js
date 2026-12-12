import { inject, track } from '@vercel/analytics';
import { eventProperties } from './analyticsEvents';

const enabled = import.meta.env.PROD && import.meta.env.VITE_PORTFOLIO_ANALYTICS === 'true';
export function startAnalytics() {
  if (!enabled) return;
  inject({
    disableAutoTrack: true,
    beforeSend: event => event.type === 'event'
      ? { ...event, url: 'https://parth-website-tau.vercel.app/' }
      : null,
  });
}

export function recordEvent(name, properties) {
  if (!enabled) return;
  const safe = eventProperties(name, properties);
  if (safe) track(name, safe);
}

export function recordResume(version, placement) {
  recordEvent('resume_click', { version, placement });
}
