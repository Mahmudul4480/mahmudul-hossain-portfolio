import { NextRequest, NextResponse } from "next/server";
import { resolveGaId } from "@/lib/tracking-config";
import { contentTooLarge, originAllowed } from "@/lib/tracking-request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GA_EVENTS = new Set(["google_play_click", "support_qr_download", "salah_upgrader_view"]);

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function cleanClientId(raw: unknown, gaCookie: string | undefined): string {
  if (typeof raw === "string" && /^\d{1,20}\.\d{1,20}$/.test(raw.trim())) return raw.trim();
  if (gaCookie) {
    const parts = gaCookie.split(".");
    if (parts.length >= 4 && /^\d+$/.test(parts[2] ?? "") && /^\d+$/.test(parts[3] ?? "")) {
      return `${parts[2]}.${parts[3]}`;
    }
  }
  return `${Math.floor(Math.random() * 1e9)}.${Math.floor(Date.now() / 1000)}`;
}

function cleanParams(raw: unknown): Record<string, string | number> {
  const record = asRecord(raw);
  const out: Record<string, string | number> = {};
  if (!record) return out;
  for (const [key, value] of Object.entries(record)) {
    if (Object.keys(out).length >= 25) break;
    if (!/^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(key)) continue;
    if (typeof value === "number" && Number.isFinite(value)) out[key] = value;
    else if (typeof value === "string") {
      const trimmed = value.trim().slice(0, 200);
      if (trimmed) out[key] = trimmed;
    }
  }
  return out;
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

  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!GA_EVENTS.has(name)) {
    return NextResponse.json({ ok: false, error: "invalid_event" }, { status: 400 });
  }

  const secret = (process.env.GA4_API_SECRET || "").trim();
  if (!secret) return NextResponse.json({ ok: false, skipped: true });

  const measurementId = resolveGaId();
  const params = cleanParams(body.params);
  params.engagement_time_msec = 100;
  if (typeof params.session_id === "string" && /^\d+$/.test(params.session_id)) {
    params.session_id = Number(params.session_id);
  }
  if (typeof params.session_id !== "number") {
    const sid = req.cookies.get("su_sid")?.value;
    if (sid && /^\d{10,13}$/.test(sid)) params.session_id = Number(sid);
  }

  const mpBody = {
    client_id: cleanClientId(body.client_id, req.cookies.get("_ga")?.value),
    events: [{ name, params }],
  };

  const res = await fetch(
    `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(secret)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mpBody),
    },
  );

  await res.text().catch(() => undefined);
  if (!res.ok) {
    console.error("[ga-event] measurement protocol", name, res.status);
    return NextResponse.json({ ok: false });
  }

  return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
  try {
    return await handle(req);
  } catch (error) {
    console.error("[ga-event]", error instanceof Error ? error.message : "failed");
    return NextResponse.json({ ok: false });
  }
}
