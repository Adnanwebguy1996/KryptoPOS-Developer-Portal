import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KryptoPOS Developers — Build with KryptoPOS API",
  description: "Developer tools and API documentation for integrating KryptoPOS crypto payments into your applications.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
