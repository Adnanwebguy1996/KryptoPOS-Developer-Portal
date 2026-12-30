import type { Metadata } from "next";
import { DocsPage } from "@/components/docs-page";

export const metadata: Metadata = { title: "Quickstart", description: "Understand the steps for preparing a KryptoPOS integration." };

export default function QuickstartPage() {
  return <DocsPage label="GETTING STARTED" title="Quickstart" description="A practical overview of the steps involved in connecting an application to KryptoPOS." sections={[
    { heading: "Before you begin", paragraphs: ["The live developer registration and API issuance flow is not available yet. This guide is a preparation checklist; it does not create credentials or initiate real payments."], bullets: ["A server-side application where secrets can be stored safely.", "A verified KryptoPOS merchant or developer account, once onboarding is released.", "A clear understanding of where payment status will be displayed and how your system will reconcile it."] },
    { heading: "The intended integration flow", paragraphs: ["Your backend will authenticate with KryptoPOS, create a payment request and return the appropriate checkout details to your frontend. Your backend—not the browser—will verify the final payment state."], bullets: ["Create a payment from your server.", "Present the returned checkout experience to the customer.", "Receive a signed payment event and verify it on your server.", "Reconcile the event with a server-side payment status before fulfilling an order."] },
    { heading: "What is not published yet", paragraphs: ["The production API base URL, authentication header, request and response fields, supported currencies and assets, and sandbox credentials must be confirmed against the actual payment engine. Do not build a production integration around guessed endpoints or sample secrets."] }
  ]} />;
}
