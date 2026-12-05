import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import GalleryPageClient from "@/components/gallery/GalleryPageClient";

export const metadata: Metadata = {
  title: "Manufacturing & Product Gallery | Formula Rub Tech Vasai",
  description:
    "Explore our factory infrastructure, hydraulic compression presses, profile extruders, compounding mills, quality testing desk, and finished industrial rubber components in Vasai East, Palghar.",
  keywords: [
    "Rubber manufacturing gallery",
    "Formula Rub Tech factory images",
    "Rubber molding photos",
    "Rubber extrusion pictures",
    "Vasai rubber plant",
    "Rubber components inspection",
  ],
  openGraph: {
    title: "Facility & Product Photo Gallery | Formula Rub Tech",
    description:
      "High-resolution photographic tour of Formula Rub Tech's industrial manufacturing plant, hydraulic presses, testing equipment, and precision rubber parts.",
    url: "https://formularubtech.com/gallery",
    siteName: "Formula Rub Tech",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://formularubtech.com/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="FACILITY &amp; PRODUCT TOUR"
        title="Manufacturing &amp; Component Gallery"
        subtitle="Take an inside look at our Vasai East production infrastructure, heavy-duty processing machinery, precision tooling, and finished industrial rubber components."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery" },
        ]}
        image="/images/hero-banner.jpg"
        showQuoteButton={true}
      />
      <GalleryPageClient />
    </>
  );
}
