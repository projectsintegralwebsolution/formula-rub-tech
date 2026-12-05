import React from "react";
import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import ProductsCatalogueClient from "@/components/products/ProductsCatalogueClient";

export const metadata: Metadata = {
  title: "Industrial Rubber Products Catalogue | Formula Rub Tech",
  description:
    "Explore Formula Rub Tech's complete catalogue of precision-engineered industrial rubber components including O-rings, gaskets, U-seals, bellows, profiles, anti-vibrators, diaphragms, sheets, and pads manufactured in Vasai, Maharashtra.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Industrial Rubber Products Catalogue | Formula Rub Tech",
    description:
      "Explore Formula Rub Tech's complete catalogue of precision-engineered industrial rubber components including O-rings, gaskets, U-seals, bellows, profiles, anti-vibrators, diaphragms, sheets, and pads.",
    url: "https://www.formularubtech.com/products",
    images: [
      {
        url: "/images/hero-banner.jpg",
        width: 1920,
        height: 960,
        alt: "Formula Rub Tech Industrial Rubber Products Catalogue",
      },
    ],
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        title="Industrial Rubber Products Catalogue"
        subtitle="Precision-moulded and continuously extruded elastomeric components engineered for high-pressure fluid sealing, vibration damping, and critical industrial applications."
        eyebrow="PRODUCT CATALOGUE"
        image="/images/hero-banner.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products" },
        ]}
        showQuoteButton={true}
      />
      <ProductsCatalogueClient />
    </>
  );
}
