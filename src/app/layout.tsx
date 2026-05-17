import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { GlassNav } from "@/components/layout/glass-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { Grain } from "@/components/primitives";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://sapphiresecurity.com"),
  title: {
    default:
      "Sapphire Security — Connecticut Security Cameras, Intercoms & Low Voltage",
    template: "%s | Sapphire Security",
  },
  description:
    "Akuvox certified installer of security cameras, smart intercoms, and structured cabling. Built like we'd build it for our own home. Serving all of Connecticut, 24/7.",
  openGraph: {
    type: "website",
    siteName: "Sapphire Security",
    locale: "en_US",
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
        <Grain />
        <GlassNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
