"use client";

/**
 * Browser helpers for Meta Pixel + Conversions API (shared event_id) and GA4 / Google Ads.
 * The static Salah Upgrader document does not use this module; it loads
 * `public/salah-upgrader/assets/su-track.js`, which follows the same contract.
 */

import {
  resolveGaId,
  resolveGoogleAdsId,
  resolveGoogleAdsPlayLabel,
  resolvePublicPixelId,
  sanitizeAdsLabel,
  sanitizeGaId,
  sanitizeGoogleAdsId,
  sanitizePixelId,
  type PublicTrackingConfig,
} from "@/lib/tracking-config";

const CLICK_KEYS = [
  "fbclid",
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

const CLICK_ID_MAX_AGE = 60 * 60 * 24 * 90;

type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __suPixelInit?: boolean;
    __suGtagInit?: boolean;
    __suAdsConfigured?: boolean;
    __suLandingView?: boolean;
    __suSiteAnalytics?: boolean;
  }
}

type CustomData = Record<string, string | number>;

let config: PublicTrackingConfig = {
  metaPixelId: resolvePublicPixelId(),
  gaId: resolveGaId(),
  googleAdsId: resolveGoogleAdsId(),
  googleAdsPlayClickLabel: resolveGoogleAdsPlayLabel(),
};

let ready = false;
let primePromise: Promise<void> | null = null;

function cookieSuffix(): string {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  return `; Max-Age=${CLICK_ID_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

function readCookie(name: string): string {
  const parts = document.cookie ? document.cookie.split(";") : [];
  for (const part of parts) {
    const trimmed = part.trim();
    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;
    if (trimmed.slice(0, idx) !== name) continue;
    try {
      return decodeURIComponent(trimmed.slice(idx + 1));
    } catch {
      return "";
    }
  }
  return "";
}

function writeCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}${cookieSuffix()}`;
}

function applyConfig(data: unknown) {
  if (!data || typeof data !== "object") return;
  const row = data as Record<string, unknown>;
  const pixel = sanitizePixelId(typeof row.metaPixelId === "string" ? row.metaPixelId : "");
  const ga = sanitizeGaId(typeof row.gaId === "string" ? row.gaId : "");
  const ads = sanitizeGoogleAdsId(typeof row.googleAdsId === "string" ? row.googleAdsId : "");
  const label = sanitizeAdsLabel(
    typeof row.googleAdsPlayClickLabel === "string" ? row.googleAdsPlayClickLabel : "",
  );
  if (pixel && !window.__suPixelInit) config = { ...config, metaPixelId: pixel };
  if (ga && !window.__suGtagInit) config = { ...config, gaId: ga };
  config = { ...config, googleAdsId: ads, googleAdsPlayClickLabel: label };
}

function maybeConfigureAds() {
  if (!config.googleAdsId || !window.gtag || window.__suAdsConfigured) return;
  window.__suAdsConfigured = true;
  window.gtag("config", config.googleAdsId);
}

function prime(): Promise<void> {
  if (ready) return Promise.resolve();
  if (primePromise) return primePromise;

  primePromise = new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      ready = true;
      resolve();
    };
    const timer = window.setTimeout(finish, 1200);
    fetch("/api/tracking-config", { credentials: "same-origin", cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        applyConfig(data);
        window.clearTimeout(timer);
        maybeConfigureAds();
        finish();
      })
      .catch(() => {
        window.clearTimeout(timer);
        finish();
      });
  });
  return primePromise;
}

export function createEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const rand = Math.floor(Math.random() * 16);
    const value = char === "x" ? rand : (rand & 0x3) | 0x8;
    return value.toString(16);
  });
}

/** Persist ad click IDs for 90 days and build `_fbc` / `_fbp` when we can. */
export function persistClickIds() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  for (const key of CLICK_KEYS) {
    const value = params.get(key)?.trim() ?? "";
    if (value) writeCookie(key, value.slice(0, 512));
  }

  const fbclid = params.get("fbclid")?.trim() || readCookie("fbclid");
  if (fbclid) {
    const existing = readCookie("_fbc");
    const suffix = `.${fbclid}`;
    if (!existing.endsWith(suffix)) writeCookie("_fbc", `fb.1.${Date.now()}.${fbclid}`);
    else if (params.get("fbclid")) writeCookie("_fbc", existing);
  }

  if (!readCookie("_fbp")) {
    const digits = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)).join("");
    writeCookie("_fbp", `fb.1.${Date.now()}.${digits}`);
  }
}

export function readAttribution(): Record<string, string> {
  if (typeof document === "undefined") return {};
  const out: Record<string, string> = {};
  for (const key of CLICK_KEYS) {
    const value = readCookie(key);
    if (value) out[key] = value;
  }
  return out;
}

export function initMetaPixel() {
  if (typeof window === "undefined" || window.__suPixelInit) return;
  window.__suPixelInit = true;
  const inline = document.createElement("script");
  inline.id = "meta-pixel";
  inline.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(config.metaPixelId)});`;
  document.head.appendChild(inline);
}

export function initGoogleTags() {
  if (typeof window === "undefined") return;
  if (window.__suGtagInit) {
    maybeConfigureAds();
    return;
  }
  window.__suGtagInit = true;
  if (config.googleAdsId) window.__suAdsConfigured = true;
  const adsLine = config.googleAdsId
    ? `gtag('config',${JSON.stringify(config.googleAdsId)});`
    : "";
  const inline = document.createElement("script");
  inline.id = "ga4-init";
  inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(config.gaId)});${adsLine}`;
  document.head.appendChild(inline);
  const ext = document.createElement("script");
  ext.async = true;
  ext.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.gaId)}`;
  document.head.appendChild(ext);
}

function ensureClientId(): string {
  const ga = readCookie("_ga");
  const parts = ga.split(".");
  if (parts.length >= 4 && /^\d+$/.test(parts[2] ?? "") && /^\d+$/.test(parts[3] ?? "")) {
    return `${parts[2]}.${parts[3]}`;
  }
  let cid = readCookie("su_cid");
  if (!/^\d+\.\d+$/.test(cid)) {
    cid = `${Math.floor(Math.random() * 1e9)}.${Math.floor(Date.now() / 1000)}`;
    writeCookie("su_cid", cid);
  }
  if (!ga) writeCookie("_ga", `GA1.1.${cid}`);
  return cid;
}

function ensureSessionId(): string {
  const existing = readCookie("su_sid");
  if (/^\d{10,13}$/.test(existing)) return existing;
  const sid = String(Math.floor(Date.now() / 1000));
  document.cookie = `su_sid=${sid}; Path=/; SameSite=Lax`;
  return sid;
}

function sendMeta(
  eventName: string,
  customData: CustomData | undefined,
  custom: boolean,
) {
  initMetaPixel();
  const eventId = createEventId();
  const payload = customData ?? {};
  if (custom) window.fbq?.("trackCustom", eventName, payload, { eventID: eventId });
  else window.fbq?.("track", eventName, payload, { eventID: eventId });

  const body: Record<string, unknown> = {
    event_name: eventName,
    event_id: eventId,
    event_source_url: window.location.href,
  };
  if (customData && Object.keys(customData).length > 0) body.custom_data = customData;
  const fbp = readCookie("_fbp");
  const fbc = readCookie("_fbc");
  if (fbp) body.fbp = fbp;
  if (fbc) body.fbc = fbc;

  fetch("/api/meta-capi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => undefined);
}

function sendGa(name: string, params?: CustomData) {
  initGoogleTags();
  const merged: CustomData = { ...readAttribution() };
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== "") merged[key] = value;
    }
  }
  window.gtag?.("event", name, merged);
  fetch("/api/ga-event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: ensureClientId(),
      name,
      params: {
        ...merged,
        session_id: Number(ensureSessionId()),
        engagement_time_msec: 100,
      },
    }),
    keepalive: true,
  }).catch(() => undefined);
}

function whenReady(run: () => void) {
  if (typeof window === "undefined") return;
  if (ready) run();
  else void prime().then(run);
}

/** Pixel + CAPI with one event_id so Meta can deduplicate the pair. */
export function trackMetaEvent(
  eventName: string,
  customData?: CustomData,
  options?: { custom?: boolean },
) {
  if (typeof window === "undefined") return;
  persistClickIds();
  whenReady(() => sendMeta(eventName, customData, Boolean(options?.custom)));
}

export function trackGaEvent(name: string, params?: CustomData) {
  if (typeof window === "undefined") return;
  persistClickIds();
  whenReady(() => sendGa(name, params));
}

function trackGoogleAdsConversion() {
  if (!config.googleAdsId || !config.googleAdsPlayClickLabel) return;
  initGoogleTags();
  window.gtag?.("event", "conversion", {
    send_to: `${config.googleAdsId}/${config.googleAdsPlayClickLabel}`,
  });
}

export function trackPlayStoreClick(
  placement: string,
  options?: { includeAdsConversion?: boolean },
) {
  if (typeof window === "undefined") return;
  const includeAds = options?.includeAdsConversion !== false;
  const customData: CustomData = {
    content_name: "Salah Upgrader",
    content_category: "Android App",
    placement: (placement || "play_store").slice(0, 80),
  };
  persistClickIds();
  whenReady(() => {
    sendMeta("Lead", customData, false);
    sendMeta("GooglePlayClick", customData, true);
    if (includeAds) trackGoogleAdsConversion();
    sendGa("google_play_click", { placement: customData.placement });
  });
}

export function trackSupportQrDownload() {
  if (typeof window === "undefined") return;
  const customData: CustomData = {
    content_name: "Salah Upgrader Support QR",
    content_category: "Android App",
  };
  persistClickIds();
  whenReady(() => {
    sendMeta("SupportQRDownload", customData, true);
    sendGa("support_qr_download", { content_name: customData.content_name });
  });
}

export function trackSalahLandingView() {
  if (typeof window === "undefined" || window.__suLandingView) return;
  window.__suLandingView = true;
  persistClickIds();
  whenReady(() => {
    sendMeta("PageView", undefined, false);
    sendMeta("ViewContent", {
      content_name: "Salah Upgrader Landing Page",
      content_category: "Android App",
    }, false);
    sendGa("salah_upgrader_view", { content_name: "Salah Upgrader Landing Page" });
  });
}

/** Load GA4, optional Google Ads, and Meta Pixel once per document. No automatic Meta PageView. */
export function initSiteAnalytics() {
  if (typeof window === "undefined" || window.__suSiteAnalytics) return;
  window.__suSiteAnalytics = true;
  persistClickIds();
  whenReady(() => {
    initGoogleTags();
    initMetaPixel();
  });
}
