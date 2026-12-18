import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LayoutWrapper } from "@/components/LayoutWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { NAME } from "@/lib/profile";
import { profileSchema } from "@/lib/schema";
import { shareImage, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/seo";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-serif",
  axes: ["opsz"],
});

export const viewport: Viewport = { themeColor: "#0f2544" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | Ken Reibman" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  authors: [{ name: NAME }],
  creator: NAME,
  keywords: [NAME, "Reibman", "Kenstera", "user experience", "software engineering"],
  openGraph: {
    type: "profile",
    firstName: "Ken",
    lastName: "Reibman",
    siteName: NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    url: SITE_URL,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [shareImage],
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${geist.variable} ${geistMono.variable} ${sourceSerif.variable} font-sans antialiased`}>
        <JsonLd data={profileSchema()} />
        <LayoutWrapper>{children}</LayoutWrapper>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
