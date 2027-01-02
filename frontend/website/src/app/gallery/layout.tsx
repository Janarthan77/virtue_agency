import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Event Gallery & Portfolio",
  description:
    "Browse Virtue IN Agency's portfolio of flagship corporate conferences, luxury auto launches, brand experiences, and gala nights delivered across Chennai and India.",
  path: "/gallery",
  keywords: [
    "Virtue IN Agency portfolio",
    "corporate event gallery",
    "event production showcase",
    "brand launch case studies",
  ],
});

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
