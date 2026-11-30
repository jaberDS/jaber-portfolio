import type { Metadata } from "next";

export const SITE = "https://jaber-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Jaber Boubaker | Cybersecurity Engineer",
  description:
    "Cybersecurity engineering student at ESPRIT (SOC, DevSecOps, Cloud Security). Seeking a 6-month PFE internship starting January 2027.",
  openGraph: {
    title: "Jaber Boubaker | Cybersecurity Engineer",
    description: "SOC · DevSecOps · Cloud Security. Seeking a PFE internship, January 2027.",
    url: SITE,
    siteName: "Jaber Boubaker",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: SITE },
};