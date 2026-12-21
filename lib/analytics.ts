export const GA_MEASUREMENT_ID = 'G-NE4EWMSCGB';

export const analyticsEventNames = [
  'calculator_used',
  'product_click',
  'payhip_click',
  'etsy_click',
  'category_filter',
  'game_launch',
  'game_started',
  'difficulty_selected',
  'answer_submitted',
  'game_completed',
  'play_again',
  'cta_click',
  'freebie_download',
  'page_view',
  'learning_journey_view',
  'progress_export',
  'progress_import',
  'achievement_earned',
  'recommended_game_click',
  'worksheet_generated',
  'worksheet_printed',
  'worksheet_pdf_downloaded',
  'mission_viewed',
  'mission_started',
  'mission_completed',
  'mission_activity_clicked',
  'mission_certificate_printed',
  'resource_filter_selected',
  'resource_result_clicked',
  'resource_type_selected',
] as const;

export type AnalyticsEventName = (typeof analyticsEventNames)[number];

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Pages made for children: no Google Analytics at all (no script, no cookies,
 * no events). The games, the Malaysian curriculum worlds and the kids' game
 * landing pages. Keep the privacy policy (section 6) in step with this list.
 */
const childDirectedPath = /^\/(?:games|learning|english-games-for-kids|grammar-games-for-kids|vocabulary-games-for-kids)(?:\/|$)/;

export function isChildDirectedPath(pathname: string) {
  return childDirectedPath.test(pathname);
}

/** Google's documented switch: while true, gtag sends nothing for this ID. */
export function setAnalyticsDisabled(disabled: boolean) {
  if (typeof window === 'undefined') return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  parameters: Record<string, string> = {},
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (isChildDirectedPath(window.location.pathname)) return;

  window.gtag('event', eventName, parameters);
}
