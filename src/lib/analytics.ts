import { PRODUCT_NAME, WHOP_URL } from "../config";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Push an event to the Google tag / GTM dataLayer. Safe no-op if the tag is blocked. */
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
  } catch {
    /* never break the page because of analytics */
  }
}

/** Fired on every click of a Whop purchase link. Use as the Google Ads conversion trigger in GTM. */
export function trackCheckoutClick(location: string) {
  trackEvent("begin_checkout", {
    cta_location: location,
    link_url: WHOP_URL,
    item_name: PRODUCT_NAME,
  });
}
