import type { Metadata } from "next";
import { DocsPage } from "@/components/docs-page";

export const metadata: Metadata = { title: "Payment lifecycle", description: "Understand safe payment creation and confirmation principles." };

export default function PaymentsPage() {
  return <DocsPage label="PAYMENTS" title="Understand the lifecycle" description="A reliable integration separates payment creation, customer checkout and final server-side confirmation." sections={[
    { heading: "1. Create from your backend", paragraphs: ["Your application server will create a payment request using a confirmed API contract. The request should be tied to an internal order reference and protected against accidental duplicate creation."] },
    { heading: "2. Present the checkout", paragraphs: ["Your frontend can present the checkout URL or payment instructions returned by the API once those response fields are defined. Do not invent checkout URLs or expose server credentials to the browser."] },
    { heading: "3. Verify the outcome", paragraphs: ["A customer returning to a success page is not proof of payment. Your backend must verify the payment through a trusted server-side status check or a verified event, according to the final KryptoPOS contract."] },
    { heading: "4. Reconcile and fulfill", paragraphs: ["Use a stable internal order reference and idempotent fulfillment logic. Record the verified status, amount and asset from the trusted payment record, and make repeated notifications safe to process."] },
    { heading: "Payment states and API fields", paragraphs: ["The developer API currently validates test API credentials but does not create payments. The authoritative state names, finality rules, supported assets, amount precision, expiry behavior, refunds and settlement details must be taken from the live payment engine rather than assumed."] }
  ]} />;
}
