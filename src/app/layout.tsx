import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import "./globals.css";

export const metadata: Metadata = {
  title: "Igena-Itambe Hospital | Official Facility Website",
  description:
    "Information about Igena-Itambe Hospital in Bosamaro, Nyamira County, Kenya. Find facility updates, health information and contact details.",
  openGraph: {
    title: "Igena-Itambe Hospital",
    description: "Caring for our community. Supporting healthier lives.",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><SiteHeader />{children}<SiteFooter /></body>
    </html>
  );
}
