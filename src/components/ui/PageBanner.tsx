"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight, ShieldCheck } from "lucide-react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  productCategory?: string;
  showQuoteButton?: boolean;
}

export default function PageBanner({
  title,
  subtitle,
  eyebrow = "FORMULA RUB TECH",
  image = "/images/hero-banner.jpg",
  breadcrumbs = [{ label: "Home", href: "/" }],
  productCategory,
  showQuoteButton = false,
}: PageBannerProps) {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    // Height reduced by exactly 50px (from standard h-[280px]/[320px]/[360px] to h-[230px]/[270px]/[310px])
    <section className="relative w-full h-[230px] sm:h-[270px] lg:h-[310px] bg-brand-navy-deep text-white overflow-hidden flex items-center">
      {/* Background Image with object-cover */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-deep via-brand-navy-deep/90 to-brand-navy-deep/65" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="max-w-3xl space-y-2 sm:space-y-2.5">
          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
            <span className="text-[11px] font-bold tracking-widest text-brand-orange uppercase">
              {eyebrow}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed font-normal line-clamp-2">
              {subtitle}
            </p>
          )}

          {/* Breadcrumb Navigation */}
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav className="flex items-center gap-1.5 pt-1 text-xs text-slate-400">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-brand-orange transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-slate-200 font-semibold">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}
        </div>

        {/* Optional Action CTA in Banner */}
        {showQuoteButton && (
          <div className="shrink-0 pt-2 md:pt-0">
            <button
              type="button"
              onClick={() => openEnquiryModal(productCategory)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-heading font-bold text-xs sm:text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-lg transition-all duration-200 group cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
