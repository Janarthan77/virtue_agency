import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact & Plan Your Event",
  description:
    "Get in touch with Virtue IN Agency in Mylapore, Chennai to plan your next corporate conference, product launch, or gala. Request a custom event proposal today.",
  path: "/contact",
  keywords: [
    "contact Virtue IN Agency",
    "plan corporate event Chennai",
    "event management quote",
    "Mylapore event agency",
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
