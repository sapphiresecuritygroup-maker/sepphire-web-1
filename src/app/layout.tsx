import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { GlassNav } from "@/components/layout/glass-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { Grain } from "@/components/primitives";
import { Analytics } from "@/components/shared/analytics";
import { JsonLd } from "@/components/shared/json-ld";
import { organizationGraph } from "@/lib/schema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

/**
 * Site-wide default Open Graph image. 1200x630 PNG saved at /public/og-default.png.
 * Each page may override `openGraph.images` to ship a page-specific share card,
 * but in the absence of an override this default carries the brand on every
 * link preview (iMessage, Slack, WhatsApp, X, LinkedIn).
 */
const DEFAULT_OG_IMAGE = {
  url: "/og-default.png",
  width: 1200,
  height: 630,
  alt: "Sapphire Security — Akuvox certified installer serving all of Connecticut",
} as const;

export const metadata: Metadata = {
  metadataBase: new URL("https://sapphire-security.com"),
  title: {
    default:
      "Sapphire Security: Cameras, Intercoms & Low Voltage in Connecticut",
    template: "%s | Sapphire Security",
  },
  alternates: { canonical: "/" },
  description:
    "Akuvox certified installer of security cameras, smart intercoms, and structured cabling. Built like we'd build it for our own home. Serving all of Connecticut, 24/7.",
  openGraph: {
    type: "website",
    siteName: "Sapphire Security",
    locale: "en_US",
    url: "/",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sapphire Security: Cameras, Intercoms & Low Voltage in Connecticut",
    description:
      "Akuvox certified installer of security cameras, smart intercoms, and structured cabling. Serving all of Connecticut, 24/7.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
  // Favicon is supplied by the src/app/icon.png file convention (the
  // Sapphire emblem). No explicit `icons` entry, so Next uses that file.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-ink text-white antialiased flex flex-col">
        <JsonLd data={organizationGraph()} />
        <Analytics />
        <Grain />
        <GlassNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
