import type { Metadata } from "next";
import { ServiceDirectionPage, serviceDirectionPages } from "@/components/ServiceDirectionPage";

export const metadata: Metadata = {
  title: "Business Process & Industry 4.0",
  description: "Business Process & Industry 4.0",
  alternates: { canonical: "/business-process-industry-4-0" },
};

export default function ProcessAdvisoryPage() {
  return <ServiceDirectionPage data={serviceDirectionPages["process-advisory"]} />;
}
