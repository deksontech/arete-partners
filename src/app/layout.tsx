import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LuxuryCursor } from "@/components/LuxuryCursor";
import { SITE_URL } from "@/content/site";
import "./globals.css";

// Fonts are self-hosted (variable-weight Latin files from Google Fonts in ./fonts) so the build
// never downloads them: next/font/google failed builds intermittently when Google's response changed.

const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  weight: "400 800",
  variable: "--font-montserrat",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

// Menu and button font: a free stand-in for GT Walsheim Pro (as used on uniqus.com).
const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  weight: "400 700",
  variable: "--font-nav",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

// Serif capitals for the header wordmark, matching the lettering in the Arete logo.
const cinzel = localFont({
  src: "./fonts/cinzel-latin.woff2",
  weight: "600 700",
  variable: "--font-brand",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: {
    default: "Arete Partners",
    template: "%s | Arete Partners",
  },
  description: "Transforming strategy into results that last",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Arete Partners",
    description: "Transforming strategy into results that last",
    url: "/",
    siteName: "Arete Partners",
    images: [{ url: "/assets/arete-partners-logo-transparent.png", width: 842, height: 843 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arete Partners",
    description: "Transforming strategy into results that last",
    images: ["/assets/arete-partners-logo-transparent.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${cinzel.variable} ${outfit.variable}`}>
      <body>
        <LuxuryCursor />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
