import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { NAME } from "@/lib/profile";
import { profileSchema } from "@/lib/schema";
import { shareImage, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/seo";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | Ken Reibman" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  authors: [{ name: NAME }],
  creator: NAME,
  keywords: [NAME, "Reibman", "Kenstera", "web design", "law firm automation", "marketing"],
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
    <html lang="en">
      <body className={`${jakarta.className} antialiased`}>
        <JsonLd data={profileSchema()} />
        <Header />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
