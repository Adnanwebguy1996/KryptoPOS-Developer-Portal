import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ApiKeyManager } from "@/components/api-key-manager";
import { SignOutButton } from "@/components/sign-out-button";

export const metadata: Metadata = { title: "Developer dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");
  const { data, error: keyError } = await supabase.from("developer_api_keys")
    .select("id,name,key_prefix,scopes,environment,created_at,last_used_at,revoked_at")
    .eq("user_id", user.id).order("created_at", { ascending: false });

  return <main className="dashboard-shell">
    <header className="dashboard-header container">
      <Link className="wordmark" href="/"><span className="brand-symbol">K</span><span>KryptoPOS <em>Developers</em></span></Link>
      <div className="dashboard-user"><span>{user.email}</span><SignOutButton /></div>
    </header>
    <section className="dashboard-intro container"><p className="eyebrow">DEVELOPER CONSOLE</p><h1>Your integration workspace.</h1><p>Manage credentials for your applications. Keep API secrets on your server and never commit them to source control.</p></section>
    <section className="container dashboard-content">
      {keyError ? <div className="notice"><span className="notice-icon">!</span><p><strong>Database setup is still pending.</strong><br />The developer credentials migration must be applied to the KryptoPOS production Supabase project before keys can be created. Please retry after database access is restored.</p></div> : <ApiKeyManager initialKeys={data ?? []} />}
      <div className="dashboard-api-note"><p className="eyebrow">API STATUS</p><strong>Payment processing is not enabled yet.</strong><p>Credential management is being prepared. Payment requests and webhook delivery will be enabled after the payment engine contract is connected and verified.</p><Link href="/docs/quickstart">Review integration requirements ↗</Link></div>
    </section>
    <footer className="site-footer container"><Link className="wordmark footer-wordmark" href="/"><span className="brand-symbol">K</span><span>KryptoPOS <em>Developers</em></span></Link><Link href="/docs">Documentation ↗</Link><small>© {new Date().getFullYear()} KryptoPOS.</small></footer>
  </main>;
}
