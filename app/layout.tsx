import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

const siteUrl = "https://gopaljeepurwar.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gopal Jee Purwar | Senior Technical Lead & Full Stack Engineering Leader",
    template: "%s | Gopal Jee Purwar",
  },
  description:
    "Senior Technical Lead and Full Stack Engineering Leader with 11+ years building scalable platforms, leading teams, owning architecture, improving reliability, and driving AI-enabled engineering transformation.",
  keywords: [
    "Gopal Jee Purwar",
    "Engineering Leader",
    "Full Stack Engineering Leader",
    "Senior Technical Lead",
    "Frontend Architect",
    "Staff Engineer",
    "AI Engineering",
    "Platform Engineering",
    "System Design",
    "Noida India",
  ],
  authors: [{ name: "Gopal Jee Purwar" }],
  creator: "Gopal Jee Purwar",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: siteUrl,
    title: "Gopal Jee Purwar | Senior Technical Lead & Full Stack Engineering Leader",
    description:
      "11+ years leading engineering teams, architecting business-critical platforms, improving reliability, and enabling AI-driven engineering transformation.",
    siteName: "Gopal Jee Purwar",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Gopal Jee Purwar - Senior Technical Lead and Full Stack Engineering Leader",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gopal Jee Purwar | Senior Technical Lead & Full Stack Engineering Leader",
    description:
      "Senior Technical Lead focused on full stack architecture, scalable platforms, reliability, engineering excellence, and AI-driven transformation.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gopal Jee Purwar",
  url: siteUrl,
  jobTitle: "Senior Technical Lead & Full Stack Engineering Leader",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressCountry: "IN",
  },
  sameAs: [
    "https://linkedin.com/in/gopal-jee-purwar-0719218a",
    "https://medium.com/@gopaljee1992",
    "https://github.com/Gopaljeepurwar",
  ],
  knowsAbout: [
    "Engineering Leadership",
    "Full Stack Engineering",
    "Frontend Architecture",
    "Platform Engineering",
    "Reliability Engineering",
    "System Design",
    "AI Engineering",
    "Retrieval Augmented Generation",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
