"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(searchParams.get("error") ? "Your confirmation link could not be completed. Please sign in or request a new link." : "");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard` }
        });
        if (authError) throw authError;
        if (data.session) router.push("/dashboard");
        else setMessage("Check your email to confirm your account, then sign in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        router.push("/dashboard"); router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed. Please try again.");
    } finally { setBusy(false); }
  }

  return <main className="auth-shell">
    <Link className="wordmark auth-brand" href="/"><span className="brand-symbol">K</span><span>KryptoPOS <em>Developers</em></span></Link>
    <section className="auth-card">
      <p className="eyebrow">DEVELOPER ACCOUNT</p>
      <h1>{mode === "signup" ? "Create your account." : "Welcome back."}</h1>
      <p className="auth-intro">{mode === "signup" ? "Register to access the developer dashboard and manage API credentials." : "Sign in to manage your developer credentials."}</p>
      <form onSubmit={submit} className="auth-form">
        <label htmlFor="developer-email">Email address</label>
        <input id="developer-email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" />
        <label htmlFor="developer-password">Password</label>
        <input id="developer-password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={10} required value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 10 characters" />
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-success" role="status">{message}</p>}
        <button className="button button-primary auth-submit" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create developer account" : "Sign in"}</button>
      </form>
      <p className="auth-switch">{mode === "signup" ? "Already registered?" : "New to KryptoPOS Developers?"} <button type="button" onClick={() => { setMode(mode === "signup" ? "login" : "signup"); setError(""); setMessage(""); }}>{mode === "signup" ? "Sign in" : "Create account"}</button></p>
    </section>
    <p className="auth-footnote">Your account is protected by KryptoPOS developer authentication.</p>
  </main>;
}
