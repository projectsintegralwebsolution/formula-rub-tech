import React from "react";
import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import QualityPageClient from "@/components/quality/QualityPageClient";

export const metadata: Metadata = {
  title: "Quality Assurance & Testing Standards | Formula Rub Tech",
  description:
    "Explore Formula Rub Tech's four-stage quality assurance protocol: raw material chemical inspection, in-process hydraulic press controls, digital dimensional measurement, and final batch inspection.",
  alternates: {
    canonical: "/quality-assurance",
  },
  openGraph: {
    title: "Quality Assurance & Testing | Formula Rub Tech",
    description:
      "Strict quality control workflow: raw polymer testing, in-process monitoring, digital Shore A durometer inspection, and dimensional measurement conforming to ISO manufacturing standards.",
    url: "https://www.formularubtech.com/quality-assurance",
    images: [
      {
        url: "/images/quality-inspection.jpg",
        width: 1200,
        height: 800,
        alt: "Formula Rub Tech Quality Assurance Bench",
      },
    ],
  },
};

export default function QualityAssurancePage() {
  return (
    <>
      <PageBanner
        title="Quality Assurance System"
        subtitle="Rigorous multi-stage quality control from raw polymer compounding to precision dimensional verification on calibrated digital micrometers and Shore A durometers."
        eyebrow="QUALITY &amp; CRAFTSMANSHIP"
        image="/images/quality-inspection.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Quality Assurance" },
        ]}
        showQuoteButton={true}
      />
      <QualityPageClient />
    </>
  );
}
