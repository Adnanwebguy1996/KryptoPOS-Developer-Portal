import type { Metadata } from "next";
import { DocsPage } from "@/components/docs-page";

export const metadata: Metadata = { title: "Webhooks", description: "Prepare for secure and reliable KryptoPOS event handling." };

export default function WebhooksPage() {
  return <DocsPage label="EVENT DELIVERY" title="Handle events safely" description="Webhooks let a payment platform notify your backend about changes. Your receiver must authenticate and process every event defensively." sections={[
    { heading: "Verify before trusting", paragraphs: ["The final signature header, signing algorithm and payload format will be documented when the KryptoPOS webhook implementation is confirmed. Never accept an event merely because it reached a public URL."], bullets: ["Read the raw request body as required by the final signature scheme.", "Verify the signature using the correct endpoint secret.", "Enforce a timestamp tolerance to reduce replay risk.", "Reject invalid signatures and record safe diagnostic details."] },
    { heading: "Make processing idempotent", paragraphs: ["A delivery may be retried or received more than once. Store a unique event identifier and ensure the same event cannot fulfill an order twice. Acknowledge only after the event has been safely accepted for processing."] },
    { heading: "Keep the receiver resilient", bullets: ["Respond quickly and move longer work to a background job.", "Use bounded retries and monitor repeated delivery failures.", "Do not log API secrets, signing secrets or unnecessary customer data.", "Reconcile important payment changes against the trusted payment record."] },
    { heading: "Contract details pending", paragraphs: ["Event names, payload schemas, signature headers, retry schedules and delivery log access will be added after implementation and verification. No sample webhook payload on this page should be treated as a production contract."] }
  ]} />;
}
