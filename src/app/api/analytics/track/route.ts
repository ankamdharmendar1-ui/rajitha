import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { recordAnalyticsEvent } from "@/lib/analytics";
import { checkRateLimit } from "@/lib/security";

const TrackEventSchema = z.object({
  type: z.enum([
    "page_view",
    "category_click",
    "product_click",
    "add_to_cart",
    "buy_now",
    "checkout_start",
  ]),
  label: z.string().max(80).optional().default(""),
});

export async function POST(req: NextRequest) {
  const rateLimited = checkRateLimit(req, "analytics_track", 120, 60_000);
  if (rateLimited) return rateLimited;

  try {
    const raw = await req.json();
    const parsed = TrackEventSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    recordAnalyticsEvent(parsed.data.type, parsed.data.label);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
