import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import PrivacyPolicyPage from "../privacy-policy/page";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read Virtue IN Agency's Privacy Policy to understand how we collect, use, and protect your personal and corporate enquiry information.",
  path: "/privacy",
  canonicalPath: "/privacy-policy",
  noIndex: true,
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
