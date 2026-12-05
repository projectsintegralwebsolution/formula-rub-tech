"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Disc, Maximize2, ShieldCheck, Layers, Spline, Sliders, Cpu, Grid, Box, Sparkles, CheckCircle2 } from "lucide-react";
import { productsData, Product } from "@/data/products";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

const iconMap: Record<string, React.ReactNode> = {
  Disc: <Disc className="w-5 h-5 text-brand-orange" />,
  Maximize2: <Maximize2 className="w-5 h-5 text-brand-orange" />,
  Shield: <ShieldCheck className="w-5 h-5 text-brand-orange" />,
  Layers: <Layers className="w-5 h-5 text-brand-orange" />,
  Spline: <Spline className="w-5 h-5 text-brand-orange" />,
  Activity: <Sliders className="w-5 h-5 text-brand-orange" />,
  Cpu: <Cpu className="w-5 h-5 text-brand-orange" />,
  Grid: <Grid className="w-5 h-5 text-brand-orange" />,
  Box: <Box className="w-5 h-5 text-brand-orange" />,
};

export default function ProductsCatalogueClient() {
  const { openEnquiryModal } = useEnquiryModal();
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const filterCategories = ["All", "Moulded Components", "Extrusions", "Damping & Protection"];

  const filteredProducts = productsData.filter((prod) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Moulded Components") {
      return ["rubber-o-rings", "rubber-gaskets", "rubber-u-seals", "rubber-diaphragms"].includes(prod.slug);
    }
    if (selectedFilter === "Extrusions") {
      return ["rubber-profiles", "rubber-bellows"].includes(prod.slug);
    }
    if (selectedFilter === "Damping & Protection") {
      return ["anti-vibrators-mounts", "rubber-sheets", "rubber-pads"].includes(prod.slug);
    }
    return true;
  });

  return (
    <div className="space-y-16 py-12 lg:py-16">
      {/* Intro Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-brand-orange uppercase bg-orange-50 px-3 py-1 rounded-full border border-brand-orange/20">
              INDUSTRIAL MANUFACTURING CATALOGUE
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              Precision Engineered Rubber Components
            </h2>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              Formula Rub Tech manufactures 9 comprehensive industrial rubber product lines. Formulated across 8 high-performance elastomers and built to stringent dimensional tolerances in compliance with international ISO standards.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedFilter(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedFilter === cat
                    ? "bg-brand-navy text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-brand-navy"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 9 Product Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-card-hover hover:border-brand-orange/40 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Product Image Frame */}
              <div className="relative h-60 bg-slate-50 overflow-hidden flex items-center justify-center p-6 border-b border-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-sm border border-slate-200 shadow-xs text-xs font-bold text-brand-navy">
                  <span>{iconMap[product.categoryIcon] || <Disc className="w-4 h-4 text-brand-orange" />}</span>
                  <span>{product.name}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <h3 className="font-heading text-xl font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                    <Link href={`/products/${product.slug}`}>
                      {product.name}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {product.shortDesc}
                  </p>

                  {/* Material Pills */}
                  <div className="pt-2 flex flex-wrap items-center gap-1.5">
                    {product.materials.slice(0, 4).map((mat, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                      >
                        {mat}
                      </span>
                    ))}
                    {product.materials.length > 4 && (
                      <span className="text-[10px] font-semibold text-slate-400">
                        +{product.materials.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-orange transition-colors group/link"
                  >
                    <span>View Specifications</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-link-hover:translate-x-1" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => openEnquiryModal(product.name)}
                    className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-brand-orange hover:bg-brand-orange-dark shadow-xs transition-colors cursor-pointer"
                  >
                    <span>Request a Quote</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engineering & Tooling Capabilities Callout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-surface rounded-2xl border border-slate-200/90 p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-3">
              <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
                CUSTOM INDUSTRIAL TOOLING
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">
                Require Non-Standard Dimensions or Custom Elastomer Compounds?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                If your machinery assembly requires custom durometer Shore A hardness, non-standard pitch circle bolt patterns, fabric insertions, or chemical formulation matching specific process fluids, our in-house toolroom and compounding engineers develop dedicated dies directly from customer CAD drawings or physical component samples.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Custom Die &amp; Mould Fabrication</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>8 Polymers Formulated In-House</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Prototype Sampling &amp; Batch Testing</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal("Other / Custom Requirement")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-md transition-all cursor-pointer"
              >
                <span>Request Custom Tooling Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/manufacturing"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-heading font-bold text-sm text-brand-navy bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
              >
                <span>Explore Manufacturing Infrastructure</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
