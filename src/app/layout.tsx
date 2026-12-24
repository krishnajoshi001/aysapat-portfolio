import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { description, siteName, siteUrl, title } from "@/lib/seo";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description,
  applicationName: siteName,
  keywords: ["web design studio", "website development", "small business websites", "landing page design", "e-commerce websites", "website redesign"],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  // Search engines are kept out until the real domain is configured.
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
  openGraph: { type: "website", siteName, title, description, locale: "en_US", url: siteUrl ? "/" : undefined },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#101114", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}