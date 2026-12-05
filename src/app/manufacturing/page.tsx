import React from "react";
import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import ManufacturingPageClient from "@/components/manufacturing/ManufacturingPageClient";

export const metadata: Metadata = {
  title: "Manufacturing Capabilities & Infrastructure | Formula Rub Tech",
  description:
    "Discover Formula Rub Tech's industrial manufacturing infrastructure in Vasai, Maharashtra. Hydraulic compression moulding, continuous rubber profile extrusion, two-roll mixing mills, and in-house die tooling.",
  alternates: {
    canonical: "/manufacturing",
  },
  openGraph: {
    title: "Rubber Manufacturing Capabilities | Formula Rub Tech",
    description:
      "Explore Formula Rub Tech's production infrastructure: hydraulic compression moulding, continuous extrusion systems, in-house tooling, and multi-polymer compounding.",
    url: "https://www.formularubtech.com/manufacturing",
    images: [
      {
        url: "/images/machinery-hydraulic-press.jpg",
        width: 1200,
        height: 800,
        alt: "Formula Rub Tech Manufacturing Capabilities",
      },
    ],
  },
};

export default function ManufacturingPage() {
  return (
    <>
      <PageBanner
        title="Manufacturing Capabilities"
        subtitle="High-tonnage hydraulic compression moulding, continuous profile extrusion systems, in-house die machining, and multi-polymer compounding in Vasai East."
        eyebrow="PRODUCTION INFRASTRUCTURE"
        image="/images/machinery-hydraulic-press.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Manufacturing" },
        ]}
        showQuoteButton={true}
      />
      <ManufacturingPageClient />
    </>
  );
}
