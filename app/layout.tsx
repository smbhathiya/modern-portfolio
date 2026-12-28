import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { profile, seoDescription, twitterHandle } from "./data";
import LiquidEffects from "./components/LiquidEffects";
import { SeasonalProvider } from "./components/Seasonal";

const unbounded = Unbounded({
  variable: "--font-display",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const title = `${profile.name} | ${profile.role} in Sri Lanka`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description: seoDescription,
  category: "technology",
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description: seoDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title,
    description: seoDescription,
  },
  // Set these env vars in Vercel after adding the site to Search Console / Bing.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#060b1f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-[17px]">
        {/* Here, not per page: its SVG filters are found by id, and Next keeps visited pages in the DOM */}
        <LiquidEffects />
        <SeasonalProvider>{children}</SeasonalProvider>
      </body>
    </html>
  );
}
