import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Discover Virtue IN Agency — our story, leadership, and 15+ years of delivering high-impact corporate events, conferences, and brand activations across India.",
  path: "/about",
  keywords: [
    "about Virtue IN Agency",
    "corporate event agency Chennai",
    "event management team India",
    "enterprise event planners",
  ],
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
