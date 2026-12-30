import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://developers.kryptopos.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KryptoPOS Developers",
    template: "%s | KryptoPOS Developers",
  },
  description:
    "Developer resources for integrating KryptoPOS payment capabilities into websites and applications.",
  applicationName: "KryptoPOS Developer Portal",
  keywords: ["KryptoPOS", "payment API", "developer documentation", "crypto payments", "webhooks"],
  openGraph: {
    title: "KryptoPOS Developers",
    description: "Build payment experiences with KryptoPOS developer resources.",
    siteName: "KryptoPOS Developers",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080d14",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
