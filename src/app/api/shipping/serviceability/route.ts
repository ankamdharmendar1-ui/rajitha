import { NextRequest, NextResponse } from "next/server";
import { checkPincodeServiceability } from "@/lib/delhivery";
import { checkRateLimit, PincodeSchema } from "@/lib/security";

export async function GET(req: NextRequest) {
  const rateLimited = checkRateLimit(req, "shipping_serviceability", 40, 60_000);
  if (rateLimited) return rateLimited;

  const pincode = req.nextUrl.searchParams.get("pincode") ?? "";
  const parsed = PincodeSchema.safeParse(pincode);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid PIN code." },
      { status: 400 }
    );
  }

  try {
    const result = await checkPincodeServiceability(parsed.data);
    return NextResponse.json(result);
  } catch (err) {
    console.error("serviceability error:", err);
    return NextResponse.json(
      { error: "Could not verify PIN code serviceability right now." },
      { status: 502 }
    );
  }
}
