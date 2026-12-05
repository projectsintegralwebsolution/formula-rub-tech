import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import MaterialsPageClient from "@/components/materials/MaterialsPageClient";

export const metadata: Metadata = {
  title: "Rubber Materials for Industrial Applications | Formula Rub Tech",
  description:
    "Explore natural rubber, silicone, NBR, EPDM, neoprene, Viton, SBR and butyl rubber materials for custom industrial rubber components.",
  keywords: [
    "Rubber materials industrial applications",
    "Natural rubber NR",
    "Silicone rubber VMQ",
    "Nitrile rubber NBR",
    "EPDM rubber",
    "Neoprene rubber CR",
    "Viton FKM fluoroelastomer",
    "SBR rubber",
    "Butyl rubber IIR",
    "Rubber material comparison",
    "Formula Rub Tech materials",
  ],
  openGraph: {
    title: "Rubber Materials for Industrial Applications | Formula Rub Tech",
    description:
      "Explore natural rubber, silicone, NBR, EPDM, neoprene, Viton, SBR and butyl rubber materials for custom industrial rubber components.",
    url: "https://formularubtech.com/materials",
    siteName: "Formula Rub Tech",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Formula Rub Tech Industrial Rubber Materials",
      },
    ],
  },
  alternates: {
    canonical: "https://formularubtech.com/materials",
  },
};

export default function MaterialsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Rubber Materials for Industrial Applications | Formula Rub Tech",
    description:
      "Explore natural rubber, silicone, NBR, EPDM, neoprene, Viton, SBR and butyl rubber materials for custom industrial rubber components.",
    url: "https://formularubtech.com/materials",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://formularubtech.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Materials",
          item: "https://formularubtech.com/materials",
        },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        { "@type": "Thing", name: "Natural Rubber (NR)" },
        { "@type": "Thing", name: "Silicone Rubber (VMQ)" },
        { "@type": "Thing", name: "Nitrile Rubber (NBR)" },
        { "@type": "Thing", name: "EPDM Rubber" },
        { "@type": "Thing", name: "Neoprene Rubber (CR)" },
        { "@type": "Thing", name: "Viton / FKM (Fluoroelastomer)" },
        { "@type": "Thing", name: "SBR Rubber" },
        { "@type": "Thing", name: "Butyl Rubber (IIR)" },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageBanner
        eyebrow="POLYMER SCIENCE &amp; COMPOUNDING"
        title="Rubber Materials for Diverse Industrial Applications"
        subtitle="Specialized elastomeric formulations engineered for high-pressure fluid sealing, thermal insulation, vibration attenuation, and custom component specifications."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Materials" },
        ]}
        image="/images/hero-banner.jpg"
        showQuoteButton={true}
      />
      <MaterialsPageClient />
    </>
  );
}
