import { NextRequest, NextResponse } from "next/server";
import { resolveServerPixelId } from "@/lib/tracking-config";
import { clientIp, contentTooLarge, originAllowed } from "@/lib/tracking-request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const META_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "Lead",
  "GooglePlayClick",
  "SupportQRDownload",
]);

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function cleanEventId(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const value = raw.trim();
  return /^[A-Za-z0-9_-]{8,80}$/.test(value) ? value : "";
}

function cleanUrl(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const value = raw.trim();
  if (!value || value.length > 1000 || !/^https?:\/\//i.test(value)) return undefined;
  return value;
}

function cleanFbp(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const value = raw.trim();
  return /^fb\.1\.\d{10,13}\.\d{8,20}$/.test(value) ? value : undefined;
}

function cleanFbc(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const value = raw.trim();
  if (value.length > 500 || !/^fb\.1\.\d{10,13}\.[^\s;]{1,400}$/.test(value)) return undefined;
  return value;
}

function cleanCustomData(raw: unknown): Record<string, string | number> | undefined {
  const record = asRecord(raw);
  if (!record) return undefined;
  const out: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(record)) {
    if (Object.keys(out).length >= 25) break;
    if (!/^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(key)) continue;
    if (typeof value === "number" && Number.isFinite(value)) out[key] = value;
    else if (typeof value === "boolean") out[key] = value ? 1 : 0;
    else if (typeof value === "string") {
      const trimmed = value.trim().slice(0, 200);
      if (trimmed) out[key] = trimmed;
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function redact(text: string, secret: string) {
  return secret ? text.split(secret).join("[redacted]") : text;
}

async function handle(req: NextRequest) {
  if (!originAllowed(req)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }
  if (contentTooLarge(req)) {
    return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const body = asRecord(payload);
  if (!body) return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });

  const eventName = typeof body.event_name === "string" ? body.event_name.trim() : "";
  const eventId = cleanEventId(body.event_id);
  if (!META_EVENTS.has(eventName) || !eventId) {
    return NextResponse.json({ ok: false, error: "invalid_event" }, { status: 400 });
  }

  const token = (process.env.META_CAPI_ACCESS_TOKEN || "").trim();
  if (!token) return NextResponse.json({ ok: false, skipped: true });

  const pixelId = resolveServerPixelId();
  const ip = clientIp(req);
  const ua = (req.headers.get("user-agent") || "").trim().slice(0, 512);
  const fbp = cleanFbp(req.cookies.get("_fbp")?.value) || cleanFbp(body.fbp);
  const fbc = cleanFbc(req.cookies.get("_fbc")?.value) || cleanFbc(body.fbc);
  const eventSourceUrl = cleanUrl(body.event_source_url) || cleanUrl(req.headers.get("referer"));
  const customData = cleanCustomData(body.custom_data);

  const userData: Record<string, string> = {};
  if (ip) userData.client_ip_address = ip;
  userData.client_user_agent = ua || "unknown";
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  const event: Record<string, unknown> = {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    action_source: "website",
    user_data: userData,
  };
  if (eventSourceUrl) event.event_source_url = eventSourceUrl;
  if (customData) event.custom_data = customData;

  const graphBody: Record<string, unknown> = { data: [event] };
  const testCode = (process.env.META_TEST_EVENT_CODE || "").trim();
  if (/^[A-Za-z0-9_-]{1,40}$/.test(testCode)) graphBody.test_event_code = testCode;

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(graphBody),
    },
  );

  const raw = await res.text();
  if (!res.ok) {
    console.error("[meta-capi] graph", eventName, res.status, redact(raw, token).slice(0, 300));
    return NextResponse.json({ ok: false });
  }

  try {
    const parsed = JSON.parse(raw) as { events_received?: number };
    if (typeof parsed.events_received === "number" && parsed.events_received < 1) {
      console.error("[meta-capi] no events received", eventName);
      return NextResponse.json({ ok: false });
    }
  } catch {
    /* A 2xx body that is not JSON still means Meta accepted the request. */
  }

  return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
  try {
    return await handle(req);
  } catch (error) {
    console.error("[meta-capi]", error instanceof Error ? error.message : "failed");
    return NextResponse.json({ ok: false });
  }
}
