/**
 * Utility functions for tracking contact form sources
 */

export interface TrackingParams {
  source?: string;
  path?: string;
}

/**
 * Creates a contact URL with tracking parameters
 */
export function createContactUrl(lang: string, params: TrackingParams = {}): string {
  const baseUrl = `/${lang}/kontakt`;
  const searchParams = new URLSearchParams();

  if (params.source) {
    searchParams.append('source', params.source);
  }

  if (params.path) {
    searchParams.append('path', params.path);
  }

  const queryString = searchParams.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

/**
 * Common tracking source identifiers
 */
export const TRACKING_SOURCES = {
  HEADER_CONTACT: 'header-contact',
  FOOTER_CONTACT: 'footer-contact',
  MOBILE_MENU_CONTACT: 'mobile-menu-contact',
  HERO_CTA: 'hero-cta',
  APPOINTMENT_BUTTON: 'appointment-button',
  TREATMENT_PAGE_CTA: 'treatment-page-cta',
  PRICE_PAGE_CTA: 'price-page-cta',
  VIP_FORM_REDIRECT: 'vip-form-redirect',
  DIRECT_ACCESS: 'direct-access',
} as const;

export type TrackingSource = (typeof TRACKING_SOURCES)[keyof typeof TRACKING_SOURCES];
