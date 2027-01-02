import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

// Trim to 3 weights — saves 2 font file requests vs the original 5
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  display: "swap", // prevents invisible text during font load (FOIT)
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Virtue IN Agency | Corporate Event Management & Brand Experiences",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Premium end-to-end corporate event management, conferences, product launches, brand activations, and gala production in Chennai and across India.",
  keywords: [
    "Virtue IN Agency",
    "corporate event management",
    "corporate event management Chennai",
    "event management agency India",
    "conference management",
    "product launch events",
    "brand activations",
    "annual gala production",
    "exhibition stall fabrication",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Virtue IN Agency | Corporate Event Management & Brand Experiences",
    description:
      "Premium end-to-end corporate event management, conferences, product launches, brand activations, and gala production in Chennai and across India.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 512,
        height: 512,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Virtue IN Agency | Corporate Event Management & Brand Experiences",
    description:
      "Premium end-to-end corporate event management, conferences, product launches, brand activations, and gala production in Chennai and across India.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/icon.png", sizes: "192x192" }],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EventPlanner",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  email: "plan@virtuein.agency",
  telephone: "+91-74010-30000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "28, Judge Jambulingam Road, Mylapore",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600004",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.044439,
    longitude: 80.264287,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  priceRange: "$$$",
  areaServed: [
    { "@type": "City", name: "Chennai" },
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "Country", name: "India" },
  ],
  description:
    "End-to-end corporate event management, conferences, product launches, brand activations, and gala production.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col font-sans bg-primary text-text-light selection:bg-accent selection:text-primary"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
