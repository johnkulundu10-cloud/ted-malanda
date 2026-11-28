import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider/ThemeProvider";
import { getSiteSetting } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const interfaceFont = Figtree({
  subsets: ["latin"],
  variable: "--font-interface",
  display: "swap",
});

const readingFont = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-reading",
  display: "swap",
});

export const metadata: Metadata = {
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  metadataBase: new URL(siteUrl),
  title: { default: "Ted Malanda — Writer, Humorist & Conservation Educationist", template: "%s — Ted Malanda" },
  description: "Personal website of Ted Malanda, Kenyan writer, humorist, editor and conservation educationist.",
  openGraph: {
    title: "Ted Malanda",
    description: "Personal website of Ted Malanda, Kenyan writer, humorist, editor and conservation educationist.",
    url: "/",
    siteName: "Ted Malanda",
    type: "website",
    locale: "en_KE",
    images: [
      {
        url: "/images/social/homepage-preview.png",
        width: 1200,
        height: 630,
        alt: "Ted Malanda — stories, commentary and observations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ted Malanda",
    description: "Personal website of Ted Malanda, Kenyan writer, humorist, editor and conservation educationist.",
    images: ["/images/social/homepage-preview.png"],
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const appearance = await getSiteSetting("appearance", { heading_font: "Figtree", reading_font: "Source Serif 4" });
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" data-heading-font={appearance.heading_font} data-reading-font={appearance.reading_font}>
      <body className={`${interfaceFont.variable} ${readingFont.variable}`}>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
