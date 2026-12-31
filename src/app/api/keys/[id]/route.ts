import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { data, error } = await supabase.from("developer_api_keys")
    .update({ revoked_at: new Date().toISOString() }).eq("id", id).eq("user_id", user.id)
    .is("revoked_at", null).select("id").maybeSingle();
  if (error) return NextResponse.json({ error: "key_revocation_failed" }, { status: 503 });
  if (!data) return NextResponse.json({ error: "key_not_found_or_already_revoked" }, { status: 404 });
  return NextResponse.json({ revoked: true }, { headers: { "Cache-Control": "private, no-store" } });
}
