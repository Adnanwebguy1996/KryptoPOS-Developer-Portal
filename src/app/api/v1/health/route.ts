import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({
    service: "KryptoPOS Developer API",
    status: "developer-api-foundation",
    payments: "not-connected",
    message: "Developer API foundation is online. Payment operations are unavailable until the KryptoPOS payment engine is connected and verified."
  }, { headers: { "Cache-Control": "no-store" } });
}
