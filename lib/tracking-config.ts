/** Public measurement IDs. Secrets (CAPI token, GA4 API secret) are read only in route handlers. */

export const META_PIXEL_FALLBACK = "1732195611569756";
export const GA_MEASUREMENT_FALLBACK = "G-C8JB2JC41C";

export type PublicTrackingConfig = {
  metaPixelId: string;
  gaId: string;
  googleAdsId: string;
  googleAdsPlayClickLabel: string;
};

export function sanitizePixelId(raw: string | undefined | null): string {
  const value = (raw ?? "").trim();
  return /^\d{6,20}$/.test(value) ? value : "";
}

export function sanitizeGaId(raw: string | undefined | null): string {
  const value = (raw ?? "").trim();
  return /^G-[A-Z0-9]+$/i.test(value) ? value : "";
}

export function sanitizeGoogleAdsId(raw: string | undefined | null): string {
  const value = (raw ?? "").trim();
  return /^AW-\d{6,20}$/.test(value) ? value : "";
}

export function sanitizeAdsLabel(raw: string | undefined | null): string {
  const value = (raw ?? "").trim();
  return /^[A-Za-z0-9_-]{1,80}$/.test(value) ? value : "";
}

export function resolvePublicPixelId(): string {
  return sanitizePixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID) || META_PIXEL_FALLBACK;
}

/** Same id the browser should init. META_PIXEL_ID wins when the server is configured with it. */
export function resolveServerPixelId(): string {
  return (
    sanitizePixelId(process.env.META_PIXEL_ID) ||
    sanitizePixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID) ||
    META_PIXEL_FALLBACK
  );
}

export function resolveGaId(): string {
  return sanitizeGaId(process.env.NEXT_PUBLIC_GA_ID) || GA_MEASUREMENT_FALLBACK;
}

export function resolveGoogleAdsId(): string {
  return sanitizeGoogleAdsId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);
}

export function resolveGoogleAdsPlayLabel(): string {
  return sanitizeAdsLabel(process.env.NEXT_PUBLIC_GOOGLE_ADS_PLAY_CLICK_LABEL);
}

export function publicTrackingConfig(): PublicTrackingConfig {
  return {
    metaPixelId: resolveServerPixelId(),
    gaId: resolveGaId(),
    googleAdsId: resolveGoogleAdsId(),
    googleAdsPlayClickLabel: resolveGoogleAdsPlayLabel(),
  };
}
