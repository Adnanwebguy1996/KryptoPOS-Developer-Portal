import type { Metadata } from "next";
import { DocsPage } from "@/components/docs-page";

export const metadata: Metadata = { title: "Quickstart", description: "Understand the steps for preparing a KryptoPOS integration." };

export default function QuickstartPage() {
  return <DocsPage label="GETTING STARTED" title="Quickstart" description="A practical overview of the steps involved in connecting an application to KryptoPOS." sections={[
    { heading: "Before you begin", paragraphs: ["Create a developer account at /login, confirm your email, and open the protected dashboard. You can generate a scoped test API key there. Payment creation is not enabled yet."], bullets: ["A server-side application where secrets can be stored safely.", "A confirmed developer account on this portal.", "A clear understanding of where payment status will be displayed and how your system will reconcile it."] },
    { heading: "The intended integration flow", paragraphs: ["Your backend will authenticate with KryptoPOS, create a payment request and return the appropriate checkout details to your frontend. Your backend—not the browser—will verify the final payment state."], bullets: ["Create a payment from your server.", "Present the returned checkout experience to the customer.", "Receive a signed payment event and verify it on your server.", "Reconcile the event with a server-side payment status before fulfilling an order."] },
    { heading: "What is not published yet", paragraphs: ["The payment endpoint currently fails closed with payment_engine_not_connected. The production API base URL, payment request and response fields, supported currencies and assets, and settlement behavior must be confirmed against the actual payment engine before a live integration is published."] }
  ]} />;
}
