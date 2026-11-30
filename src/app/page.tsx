import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { HomeHeroCarousel } from "@/components/HomeHeroCarousel";

const description =
  "Arete Partners is a tech-enabled consulting firm that turns strategy into measurable results through the Arete Execution System™.";

export const metadata: Metadata = {
  description,
  // Page-level openGraph/twitter replace the layout's objects, so repeat the shared fields.
  openGraph: {
    title: "Arete Partners",
    description,
    url: "/",
    siteName: "Arete Partners",
    images: [{ url: "/assets/arete-partners-logo-transparent.png", width: 842, height: 843 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arete Partners",
    description,
    images: ["/assets/arete-partners-logo-transparent.png"],
  },
};

export default function Home() {
  return (
    <>
      <HomeHeroCarousel />
      <HomePage />
    </>
  );
}
