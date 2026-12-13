import type { NextRequest } from "next/server";

const KNOWN_HOSTS = new Set(["mahmudulhossain.com", "www.mahmudulhossain.com"]);

function hostname(host: string) {
  return host.replace(/:\d+$/, "").replace(/^\[|\]$/g, "").toLowerCase();
}

function isLoopback(host: string) {
  const name = hostname(host);
  return name === "localhost" || name === "127.0.0.1" || name === "::1";
}

/** Browser POSTs include Origin. Curl and same-server calls often omit it, which is allowed. */
export function originAllowed(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;

  let originHost = "";
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  const requestHost = (req.headers.get("x-forwarded-host") || req.headers.get("host") || req.nextUrl.host)
    .split(",")[0]
    .trim();

  if (originHost === requestHost || hostname(originHost) === hostname(requestHost)) return true;
  if (isLoopback(originHost) && isLoopback(requestHost)) return true;
  if (KNOWN_HOSTS.has(hostname(originHost))) return true;

  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (!site) return false;
  try {
    return hostname(new URL(site).host) === hostname(originHost);
  } catch {
    return false;
  }
}

export function clientIp(req: NextRequest): string | undefined {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim() ?? "";
    if (first && first.toLowerCase() !== "unknown") return first.slice(0, 64);
  }
  const real = req.headers.get("x-real-ip")?.trim() ?? "";
  if (real && real.toLowerCase() !== "unknown") return real.slice(0, 64);
  return undefined;
}

export function contentTooLarge(req: NextRequest): boolean {
  const len = Number(req.headers.get("content-length") || 0);
  return Number.isFinite(len) && len > 20_000;
}
