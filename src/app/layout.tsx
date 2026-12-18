import type { Metadata } from "next";
import { Cinzel, Montserrat, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LuxuryCursor } from "@/components/LuxuryCursor";
import { SITE_URL } from "@/content/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

// Menu and button font: a free stand-in for GT Walsheim Pro (as used on uniqus.com).
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nav",
  display: "swap",
});

// Serif capitals for the header wordmark, matching the lettering in the Arete logo.
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-brand",
  display: "swap",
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
