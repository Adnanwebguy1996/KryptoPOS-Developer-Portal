import { createHash } from "node:crypto";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const authorization = request.headers.get("authorization") ?? "";
  const match = authorization.match(/^Bearer (kp_(?:test|live)_[A-Za-z0-9_-]+)$/);
  if (!match) return NextResponse.json({ error: "invalid_api_key", message: "Send your API key using Authorization: Bearer <key>." }, { status: 401 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) return NextResponse.json({ error: "api_auth_not_configured" }, { status: 503 });
  const admin = createSupabaseClient(url, secretKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const keyHash = createHash("sha256").update(match[1]).digest("hex");
  const { data: credential, error } = await admin.from("developer_api_keys")
    .select("id,user_id,scopes,environment,expires_at").eq("key_hash", keyHash).is("revoked_at", null).maybeSingle();
  if (error) return NextResponse.json({ error: "credential_store_unavailable" }, { status: 503 });
  if (!credential || (credential.expires_at && new Date(credential.expires_at).getTime() <= Date.now())) {
    return NextResponse.json({ error: "invalid_api_key" }, { status: 401 });
  }
  if (!credential.scopes.includes("payments:write")) return NextResponse.json({ error: "insufficient_scope", required: "payments:write" }, { status: 403 });
  const { error: usageError } = await admin.from("developer_api_keys").update({ last_used_at: new Date().toISOString() }).eq("id", credential.id);
  if (usageError) return NextResponse.json({ error: "credential_store_unavailable" }, { status: 503 });
  return NextResponse.json({
    error: "payment_engine_not_connected",
    message: "Your API key is valid, but payment creation is not enabled until the KryptoPOS payment engine is connected."
  }, { status: 503, headers: { "Cache-Control": "no-store" } });
}
