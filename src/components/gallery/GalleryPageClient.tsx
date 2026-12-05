"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, Maximize2, Layers, Factory, Cpu, ShieldCheck } from "lucide-react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

interface GalleryItem {
  id: string;
  title: string;
  category: "Manufacturing Facility" | "Rubber Products" | "Machinery & Equipment" | "Production Process" | "Quality Inspection";
  src: string;
  caption: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "fac-1",
    title: "Formula Rub Tech Manufacturing Works",
    category: "Manufacturing Facility",
    src: "/images/factory-about.jpg",
    caption: "Our specialized manufacturing facility located in Rashmi Industrial Estate, Navghar, Vasai East.",
  },
  {
    id: "fac-2",
    title: "Industrial Plant Infrastructure",
    category: "Manufacturing Facility",
    src: "/images/industrial-bg.jpg",
    caption: "Equipped for heavy-duty industrial compounding, hydraulic moulding, and continuous profile extrusions.",
  },
  {
    id: "prod-1",
    title: "Precision Rubber O-Rings",
    category: "Rubber Products",
    src: "/images/rubber-o-rings.jpg",
    caption: "High-precision elastomeric O-rings molded in tight dimensional tolerances for static and dynamic fluid sealing.",
  },
  {
    id: "prod-2",
    title: "Industrial Flange Gaskets",
    category: "Rubber Products",
    src: "/images/rubber-gaskets.jpg",
    caption: "Custom molded and die-cut flat gaskets engineered for pipe flanges and pressure vessel casings.",
  },
  {
    id: "prod-3",
    title: "Hydraulic Rod & Piston U-Seals",
    category: "Rubber Products",
    src: "/images/rubber-u-seals.jpg",
    caption: "Self-energizing U-cup seals designed for reciprocating cylinders in hydraulic presses and machinery.",
  },
  {
    id: "prod-4",
    title: "Convoluted Rubber Bellows",
    category: "Rubber Products",
    src: "/images/rubber-bellows.jpg",
    caption: "Dynamic dust boots and expansion sleeves shielding reciprocating shafts from contaminants.",
  },
  {
    id: "prod-5",
    title: "Continuous Extruded Profiles",
    category: "Rubber Products",
    src: "/images/rubber-profiles.jpg",
    caption: "EPDM, Silicone, and Neoprene solid and sponge profiles for door enclosures, glazing, and panels.",
  },
  {
    id: "prod-6",
    title: "Heavy-Duty Anti-Vibrators",
    category: "Rubber Products",
    src: "/images/anti-vibrators.jpg",
    caption: "Elastomeric mounts attenuating mechanical vibration and noise across generator sets and compressors.",
  },
  {
    id: "prod-7",
    title: "Reinforced Rubber Diaphragms",
    category: "Rubber Products",
    src: "/images/rubber-diaphragm.png",
    caption: "Flexible homogeneous and fabric-reinforced membranes for pressure sensing and chemical metering valves.",
  },
  {
    id: "prod-8",
    title: "Industrial Elastomeric Sheeting",
    category: "Rubber Products",
    src: "/images/rubber-sheet.png",
    caption: "Solid and fabric-inserted sheeting rolls supplied across 8 polymers for gasketing and tank lining.",
  },
  {
    id: "prod-9",
    title: "Solid Buffer Pads & Footings",
    category: "Rubber Products",
    src: "/images/rubber-pads.jpg",
    caption: "Heavy-duty impact-absorbing buffer pads engineered for machinery footings and foundation isolation.",
  },
  {
    id: "prod-10",
    title: "Engineered Elastomer Components",
    category: "Rubber Products",
    src: "/images/hero-slide-2.jpg",
    caption: "Comprehensive assortment of custom-moulded and extruded rubber components for industrial applications.",
  },
  {
    id: "mach-1",
    title: "Hydraulic Compression Press",
    category: "Machinery & Equipment",
    src: "/images/machinery-hydraulic-press.jpg",
    caption: "High-tonnage hydraulic presses equipped with multi-zone heated platens for flash-free vulcanization.",
  },
  {
    id: "mach-2",
    title: "Continuous Rubber Extrusion Line",
    category: "Machinery & Equipment",
    src: "/images/machinery-extrusion.jpg",
    caption: "Continuous extruder systems producing uniform cross-sectional profiles and weatherstrips.",
  },
  {
    id: "mach-3",
    title: "Two-Roll Compounding Mixing Mill",
    category: "Machinery & Equipment",
    src: "/images/machinery-mixing-mill.jpg",
    caption: "Heavy-duty two-roll mills providing homogeneous dispersion of polymers, vulcanizers, and carbon black.",
  },
  {
    id: "proc-1",
    title: "Precision Elastomer Vulcanization",
    category: "Production Process",
    src: "/images/hero-banner.jpg",
    caption: "Engineered compression moulding and post-cure processing ensuring high tensile strength and resilience.",
  },
  {
    id: "qual-1",
    title: "Digital Dimensional Inspection Bench",
    category: "Quality Inspection",
    src: "/images/quality-inspection.jpg",
    caption: "Multi-stage inspection utilizing calibrated digital vernier calipers and optical comparator gauges.",
  },
];

const categories = [
  "All",
  "Manufacturing Facility",
  "Rubber Products",
  "Machinery & Equipment",
  "Production Process",
  "Quality Inspection",
] as const;

export default function GalleryPageClient() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { openEnquiryModal } = useEnquiryModal();

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === "All") return true;
    return item.category === activeCategory;
  });

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  // Lock body scroll and keyboard navigation when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  return (
    <div className="space-y-12 lg:space-y-16 py-12 lg:py-18">
      {/* Category Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-brand-navy text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-brand-navy"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Image Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer shadow-xs hover:shadow-card-hover hover:border-brand-orange/50 transition-all duration-300"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/90 via-brand-navy-deep/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Tag & Zoom indicator */}
              <div className="absolute top-3 right-3 p-2 rounded-lg bg-black/40 backdrop-blur-md text-white/80 group-hover:text-brand-orange group-hover:bg-white transition-colors">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Caption details at bottom */}
              <div className="absolute bottom-0 inset-x-0 p-4 space-y-1 text-white">
                <span className="text-[10px] font-mono font-bold tracking-widest text-brand-orange uppercase block">
                  {item.category}
                </span>
                <h4 className="font-heading text-sm font-bold text-white line-clamp-1 group-hover:text-brand-orange transition-colors">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/95 backdrop-blur-md animate-fade-in"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-brand-orange text-white transition-colors z-50 focus:outline-none"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Previous */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-brand-orange text-white transition-colors z-50 focus:outline-none"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Navigation Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-brand-orange text-white transition-colors z-50 focus:outline-none"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center"
          >
            <div className="relative w-full h-[55vh] sm:h-[65vh] rounded-2xl overflow-hidden border border-white/10 bg-black/40">
              <Image
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].title}
                fill
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="object-contain"
              />
            </div>

            {/* Lightbox Footer Caption */}
            <div className="w-full mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-white px-2">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-brand-orange uppercase block">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="font-heading text-lg font-bold">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="text-xs text-slate-300 max-w-2xl leading-relaxed mt-0.5">
                  {filteredItems[lightboxIndex].caption}
                </p>
              </div>

              <div className="shrink-0 text-xs text-slate-400 font-mono">
                {lightboxIndex + 1} / {filteredItems.length}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-brand-surface border border-slate-200 text-center space-y-4">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-navy">
            Looking for Custom Industrial Rubber Component Manufacturing?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Discuss your technical drawings, durometer hardness requirements, or sample replication with our engineering team in Vasai East.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-sm transition-colors cursor-pointer"
            >
              <span>Request a Quote</span>
            </button>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-heading font-bold text-sm text-brand-navy bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
