import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import TermsAndConditionsPage from "../terms-and-conditions/page";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review Virtue IN Agency's Terms and Conditions governing corporate event planning, production services, and website usage.",
  path: "/terms",
  canonicalPath: "/terms-and-conditions",
  noIndex: true,
});

export default function Page() {
  return <TermsAndConditionsPage />;
}
