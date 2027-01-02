import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description:
    "Explore our full-suite corporate event services: conferences & conclaves, product launches, annual galas, brand activations, stage & AV production, and stall fabrication.",
  path: "/services",
  keywords: [
    "corporate event services",
    "conference management",
    "product launch production",
    "brand activation agency",
    "exhibition stall fabrication Chennai",
    "AV stage production",
  ],
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
