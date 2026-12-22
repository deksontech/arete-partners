import type { Metadata } from "next";
import { ServiceDirectionPage, serviceDirectionPages } from "@/components/ServiceDirectionPage";

export const metadata: Metadata = {
  title: "Operational Excellence & Tech-Enabled Transformation",
  description: "Operational Excellence & Tech-Enabled Transformation",
  alternates: { canonical: "/operational-excellence-tech-enabled-transformation" },
};

export default function OperationalExcellencePage() {
  return <ServiceDirectionPage data={serviceDirectionPages["operational-excellence"]} />;
}
