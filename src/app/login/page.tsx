import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
export const metadata: Metadata = { title: "Developer sign in", robots: { index: false, follow: false } };
export default function LoginPage() {
  return <Suspense fallback={<main className="auth-shell"><p>Loading secure sign-in…</p></main>}><AuthForm /></Suspense>;
}
