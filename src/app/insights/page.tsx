import type { Metadata } from "next";
import { InsightsLanding } from "./InsightsLanding";

export const metadata: Metadata = {
  title: "Insights",
  description: "Insights, perspectives, publications, news, and updates from Arete Partners.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return <InsightsLanding />;
}
