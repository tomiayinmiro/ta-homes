import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import ConsentBanner from "@/components/consent-banner";
import { getSettings } from "@/lib/content";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TA Homes — Homes to come home to",
    template: "%s — TA Homes",
  },
  description:
    "TA Homes builds completed apartments and luxury villas in Abuja — quieter luxury for Nigerian families and diaspora buyers coming home.",
  metadataBase: new URL("https://tahomes.example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = getSettings();

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bone text-ink">
        <Nav whatsappNumber={settings.whatsappNumber} message={settings.defaultWhatsappMessage} />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
