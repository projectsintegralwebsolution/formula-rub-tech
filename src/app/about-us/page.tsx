import React from "react";
import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import AboutPageClient from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | Formula Rub Tech - Industrial Rubber Manufacturer",
  description:
    "Learn about Formula Rub Tech, an established industrial rubber manufacturer in Vasai East, Maharashtra founded in 2017. Specializing in precision rubber moulding, continuous extrusions, and custom tooling solutions.",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About Formula Rub Tech | Precision Rubber Solutions",
    description:
      "Established in 2017 in Vasai East, Maharashtra, Formula Rub Tech specializes in precision rubber moulding, continuous extrusions, and custom elastomeric tooling.",
    url: "https://www.formularubtech.com/about-us",
    images: [
      {
        url: "/images/factory-about.jpg",
        width: 1200,
        height: 800,
        alt: "About Formula Rub Tech Manufacturing Works",
      },
    ],
  },
};

export default function AboutUsPage() {
  return (
    <>
      <PageBanner
        title="About Formula Rub Tech"
        subtitle="Established manufacturer in Vasai East, Palghar, specializing in high-precision rubber moulding, continuous extrusion profiles, and custom elastomeric tooling since 2017."
        eyebrow="COMPANY PROFILE"
        image="/images/factory-about.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        showQuoteButton={true}
      />
      <AboutPageClient />
    </>
  );
}
