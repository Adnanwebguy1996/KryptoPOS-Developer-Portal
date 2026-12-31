import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
const allowedScopes = new Set(["payments:read", "payments:write", "webhooks:read", "webhooks:write"]);

export async function GET() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { data, error } = await supabase.from("developer_api_keys")
    .select("id,name,key_prefix,scopes,environment,created_at,last_used_at,expires_at,revoked_at")
    .eq("user_id", user.id).order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: "key_store_unavailable" }, { status: 503 });
  return NextResponse.json({ keys: data ?? [] }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "invalid_json" }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  const input = body as { name?: unknown; environment?: unknown; scopes?: unknown };
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (input.environment === "live") return NextResponse.json({ error: "live_keys_not_available_yet" }, { status: 400 });
  const environment = "test";
  const requestedScopes = Array.isArray(input.scopes) ? input.scopes : ["payments:read"];
  const scopes = [...new Set(requestedScopes.filter((scope): scope is string => typeof scope === "string" && allowedScopes.has(scope)))];
  if (name.length < 1 || name.length > 80) return NextResponse.json({ error: "name_must_be_1_to_80_characters" }, { status: 400 });
  if (scopes.length === 0 || scopes.length !== requestedScopes.length) return NextResponse.json({ error: "invalid_scopes" }, { status: 400 });
  const secret = `kp_${environment}_${randomBytes(32).toString("base64url")}`;
  const keyHash = createHash("sha256").update(secret).digest("hex");
  const keyPrefix = secret.slice(0, 15);
  const { data, error } = await supabase.from("developer_api_keys")
    .insert({ user_id: user.id, name, environment, scopes, key_prefix: keyPrefix, key_hash: keyHash })
    .select("id,name,key_prefix,scopes,environment,created_at").single();
  if (error || !data) return NextResponse.json({ error: "key_creation_failed" }, { status: 503 });
  return NextResponse.json({ key: data, secret, warning: "Copy this secret now. It cannot be displayed again." }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
}
