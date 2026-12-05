import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productsData, getProductBySlug } from "@/data/products";
import PageBanner from "@/components/ui/PageBanner";
import ProductDetailClient from "@/components/products/ProductDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const paramsList = productsData.map((product) => ({
    slug: product.slug,
  }));
  // Add legacy alias for anti-vibrators
  paramsList.push({ slug: "anti-vibrators" });
  return paramsList;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Formula Rub Tech",
      description: "The requested industrial rubber product could not be located.",
    };
  }

  return {
    title: `${product.name} Manufacturer & Supplier | Formula Rub Tech`,
    description: `${product.name}: ${product.shortDesc} Manufactured in Vasai, Maharashtra in accordance with ISO standards. Available in NBR, Silicone, EPDM, Viton, and Neoprene.`,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Precision Industrial Rubber Solutions`,
      description: product.shortDesc,
      url: `https://www.formularubtech.com/products/${product.slug}`,
      images: [
        {
          url: product.image,
          width: 800,
          height: 600,
          alt: `${product.name} - Formula Rub Tech`,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = productsData.filter((p) =>
    product.relatedSlugs.includes(p.slug)
  );

  return (
    <>
      <PageBanner
        title={product.name}
        subtitle={product.tagline}
        eyebrow="INDUSTRIAL RUBBER COMPONENTS"
        image="/images/hero-banner.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
        productCategory={product.name}
        showQuoteButton={true}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
