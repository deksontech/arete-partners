import type { Metadata } from "next";
import { ServiceDirectionPage, serviceDirectionPages } from "@/components/ServiceDirectionPage";

export const metadata: Metadata = {
  title: "Tech-Enabled Transformation",
  description: "Tech-Enabled Transformation",
  alternates: { canonical: "/tech-enabled-transformation" },
};

export default function OperationalExcellencePage() {
  return <ServiceDirectionPage data={serviceDirectionPages["operational-excellence"]} />;
}
