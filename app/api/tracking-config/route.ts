import { NextResponse } from "next/server";
import { publicTrackingConfig } from "@/lib/tracking-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public measurement IDs for the static landing page and the client helper. No secrets. */
export function GET() {
  return NextResponse.json(publicTrackingConfig(), {
    headers: { "Cache-Control": "no-store" },
  });
}
