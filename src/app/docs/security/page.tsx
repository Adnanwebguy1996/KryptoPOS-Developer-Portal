import type { Metadata } from "next";
import { DocsPage } from "@/components/docs-page";

export const metadata: Metadata = { title: "Authentication & security", description: "Security principles for KryptoPOS API integrations." };

export default function SecurityPage() {
  return <DocsPage label="AUTHENTICATION & SECURITY" title="Protect every request" description="The developer platform is being designed around server-side credentials, scoped access and safe handling of payment events." sections={[
    { heading: "Credential model", paragraphs: ["The developer dashboard now supports test API keys for individual integrations. Each key is generated server-side, shown once, and stored only as a SHA-256 hash. Send it to API endpoints using the Authorization: Bearer header. Live credentials remain unavailable until payment processing is connected."], bullets: ["Secrets should be displayed only at creation time.", "Store only a cryptographic hash of a credential on the server.", "Support revocation and rotation without exposing existing secret values.", "Use test credentials while the payment engine integration is being completed. Live credentials are not available yet."] },
    { heading: "Keep secrets on your server", paragraphs: ["Never put private API credentials in frontend JavaScript, mobile app bundles, public repositories or client-side environment variables. Browser code should call your own backend, and your backend should call the payment API."] },
    { heading: "Request and event safety", bullets: ["Use TLS for all API communication.", "Apply least-privilege scopes and tenant isolation on every request.", "Use idempotency for operations that may be retried.", "Verify webhook signatures and timestamps before processing events.", "Keep audit records for credential and payment-related actions."] },
    { heading: "Report a security concern", paragraphs: ["Please do not include secret keys, wallet recovery phrases or customer payment data in support messages. Contact the developer team to coordinate a responsible report."] }
  ]} />;
}
