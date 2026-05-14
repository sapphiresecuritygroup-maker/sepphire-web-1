import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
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
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white text-ink antialiased flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
