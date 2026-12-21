import type { Metadata } from "next";
import { ServiceDirectionPage, serviceDirectionPages } from "@/components/ServiceDirectionPage";

export const metadata: Metadata = {
  title: "Shared Services & GCC",
  description: "Shared Services & GCC",
  alternates: { canonical: "/shared-services-gcc" },
};

export default function CorporateFunctionPage() {
  return <ServiceDirectionPage data={serviceDirectionPages["corporate-function"]} />;
}
