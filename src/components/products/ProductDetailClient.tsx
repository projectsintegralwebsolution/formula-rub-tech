"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Check, ShieldCheck, Wrench, Layers, Factory, Clock, ChevronRight, HelpCircle, FileText, Send } from "lucide-react";
import { Product, productsData } from "@/data/products";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const { openEnquiryModal } = useEnquiryModal();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="space-y-16 lg:space-y-24 py-12 lg:py-20">
      {/* 1. Product Overview & Key Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Visual Presentation */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative h-80 sm:h-96 w-full rounded-2xl bg-slate-50 border border-slate-200 p-8 flex items-center justify-center shadow-sm overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain p-6 hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-white/95 border border-slate-200 text-xs font-bold text-brand-navy shadow-xs flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-orange" />
                <span>ISO-Standard Production</span>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="bg-brand-surface rounded-2xl border border-slate-200/90 p-5 space-y-3.5">
              <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-200">
                <span>Hardness Range:</span>
                <strong className="text-slate-900 font-semibold">{product.hardnessRange}</strong>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-200">
                <span>Tooling Available:</span>
                <strong className="text-slate-900 font-semibold">Standard &amp; Custom CAD</strong>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Batch Inspection:</span>
                <strong className="text-emerald-700 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% Dimensional Check
                </strong>
              </div>

              <button
                type="button"
                onClick={() => openEnquiryModal(product.name)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-md transition-colors cursor-pointer"
              >
                <span>Request a Quote for {product.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Detailed Introduction & Features */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
                PRODUCT OVERVIEW &amp; FUNCTIONALITY
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight">
                {product.tagline}
              </h2>
            </div>

            {/* Overview Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              {product.detailedOverview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Functional Features */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <h3 className="font-heading text-base font-bold text-brand-navy">
                Key Performance Advantages
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs sm:text-sm text-slate-700">
                    <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Technical Specifications Table */}
      <section className="bg-brand-surface py-14 lg:py-18 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
              ENGINEERING PARAMETERS
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Technical Specifications &amp; Dimensional Standards
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Standard tooling conforms to international elastomeric tolerances. Custom dimensions and specialized compound durometers can be formulated upon engineering drawing review.
            </p>
          </div>

          {/* Specifications Grid */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {product.specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-1 md:grid-cols-12 p-4 sm:px-6 sm:py-4.5 gap-2 md:gap-4 items-center ${
                    idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                  }`}
                >
                  <div className="md:col-span-4 text-xs sm:text-sm font-bold text-brand-navy flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>{spec.label}</span>
                  </div>
                  <div className="md:col-span-8 text-xs sm:text-sm text-slate-600 font-medium">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Available Materials Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
            POLYMERS &amp; COMPOUNDING
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">
            Available Elastomers for {product.name}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Formulated in-house to match the specific fluid contact, continuous operating temperatures, and mechanical demands of your assembly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {product.materialDetails.map((mat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-brand-orange/40 hover:shadow-sm transition-all duration-200 space-y-2.5"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h4 className="font-heading text-base font-bold text-brand-navy">
                  {mat.name}
                </h4>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-orange-50 text-brand-orange border border-brand-orange/15">
                  {mat.grade}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {mat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Applications & Industries */}
      <section className="bg-brand-navy-deep text-white py-16 lg:py-20 overflow-hidden relative">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(#F04416_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
              SECTOR APPLICATIONS
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
              Industrial Use Cases for {product.name}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Fulfilling critical fluid containment, environmental protection, and mechanical buffering across heavy manufacturing and equipment sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.applicationsList.map((app, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-orange/50 hover:bg-white/10 transition-all duration-300 space-y-2.5 backdrop-blur-sm"
              >
                <span className="text-[10px] font-mono font-bold tracking-widest text-brand-orange uppercase">
                  {app.industry}
                </span>
                <h4 className="font-heading text-base font-bold text-white">
                  {app.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {app.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Custom Tooling & Manufacturing Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-50 via-white to-orange-50/30 rounded-3xl border border-slate-200/90 p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
                MADE TO CUSTOM SPECIFICATIONS
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy">
                Custom Tooling from CAD Drawings or Physical Samples
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.customTooling}
              </p>
              <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-700 font-medium">
                <div className="p-3 rounded-xl bg-white border border-slate-200/70 shadow-xs">
                  <strong className="block text-brand-navy font-bold text-sm mb-0.5">1. Drawing Review</strong>
                  <span>2D/3D CAD tolerances &amp; chemical application analysis</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200/70 shadow-xs">
                  <strong className="block text-brand-navy font-bold text-sm mb-0.5">2. Die Machining</strong>
                  <span>In-house toolroom machining with flash-free parting lines</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200/70 shadow-xs">
                  <strong className="block text-brand-navy font-bold text-sm mb-0.5">3. Batch Sampling</strong>
                  <span>Dimensional inspection and pre-production approval</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal(product.name)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-md transition-all cursor-pointer"
              >
                <span>Request Custom Tooling Quote</span>
                <Send className="w-4 h-4" />
              </button>
              <Link
                href="/contact-us"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-heading font-bold text-sm text-brand-navy bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
              >
                <span>Contact Engineering Desk</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Product-Specific FAQs Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
            TECHNICAL FAQS
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">
            Frequently Asked Questions on {product.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Answers to common engineering queries regarding dimensional standards, compound selection, and ordering.
          </p>
        </div>

        <div className="space-y-3 pt-4">
          {product.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-heading text-sm sm:text-base font-bold text-brand-navy hover:text-brand-orange transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-brand-orange" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Related Products Cross-Navigation */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-6 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
                COMPATIBLE COMPONENTS
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-navy">
                Related Industrial Products
              </h3>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-brand-orange transition-colors"
            >
              <span>View All 9 Product Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/products/${rel.slug}`}
                className="group p-4 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-brand-orange/50 hover:shadow-sm transition-all duration-200 flex items-center gap-4"
              >
                <div className="relative w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 p-2 shrink-0 flex items-center justify-center overflow-hidden">
                  <Image
                    src={rel.image}
                    alt={rel.name}
                    fill
                    sizes="64px"
                    className="object-contain p-1 group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading text-sm font-bold text-brand-navy group-hover:text-brand-orange transition-colors truncate">
                    {rel.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                    {rel.shortDesc}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-blue group-hover:text-brand-orange">
                    <span>Inspect specifications</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8. Final Page Enquiry CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-navy to-brand-navy-light text-white p-8 sm:p-12 text-center space-y-6">
          <span className="inline-block text-xs font-bold tracking-widest text-brand-orange uppercase">
            TECHNICAL RFQ DESK
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold max-w-2xl mx-auto tracking-tight">
            Ready to Discuss Your {product.name} Requirement?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Our engineering team in Vasai East provides technical drawing evaluation, compound selection assistance, and rapid sample batch manufacturing.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openEnquiryModal(product.name)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-lg transition-all cursor-pointer"
            >
              <span>Request a Quote for {product.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="tel:+919503220778"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-heading font-semibold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
            >
              <span>Call +91 9503220778</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
