"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Scale,
  Sliders,
  Microscope,
  ClipboardCheck,
  CheckCircle2,
  FileText,
  ArrowRight,
  Gauge,
  Check,
  Send,
} from "lucide-react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

export default function QualityPageClient() {
  const { openEnquiryModal } = useEnquiryModal();

  const inspectionStages = [
    {
      step: "01",
      title: "Raw Material & Chemical Testing",
      subtitle: "Polymer Purity & Specific Gravity",
      desc: "Every incoming consignment of raw synthetic elastomers, natural rubber sheets, carbon black fillers, and curing activators undergoes chemical purity, specific gravity, and moisture verification before release for compounding.",
      icon: <Scale className="w-5 h-5 text-brand-orange" />,
      checks: [
        "Polymer specific gravity verification",
        "Raw batch chemical purity inspection",
        "Moisture & volatile matter assessment",
        "Curing agent activity verification",
      ],
    },
    {
      step: "02",
      title: "In-Process Mixing & Curing Checks",
      subtitle: "Hardness Repeatability & Cycle Control",
      desc: "During mastication on two-roll mills, rheological behavior and plasticization are evaluated. In hydraulic moulding and continuous extrusion, platen temperatures, hydraulic pressures, and dwell cycle times are strictly monitored.",
      icon: <Sliders className="w-5 h-5 text-brand-orange" />,
      checks: [
        "Homogeneous carbon black dispersion check",
        "Shore A durometer hardness batch verification",
        "Heated platen multi-zone temperature logging",
        "Controlled vulcanization dwell time",
      ],
    },
    {
      step: "03",
      title: "Dimensional & Tolerance Inspection",
      subtitle: "High-Precision Calipers & Micrometers",
      desc: "Moulded O-rings, gaskets, U-seals, and extruded profiles are measured using digital vernier calipers, micrometers, and optical gauge comparators to verify compliance with customer engineering drawings.",
      icon: <Gauge className="w-5 h-5 text-brand-orange" />,
      checks: [
        "Inner/Outer diameter (ID/OD) compliance",
        "Cross-sectional wall thickness verification",
        "Pitch circle diameter (PCD) & bolt hole alignment",
        "Flash-free parting line inspection",
      ],
    },
    {
      step: "04",
      title: "Final Product & Finish Verification",
      subtitle: "Physical Integrity & Batch Release",
      desc: "Before protective packaging and dispatch, finished lots undergo 100% visual surface inspection for flow lines, air entrapment, or voids. Physical batch test reports and Certificates of Analysis (COA) are generated upon request.",
      icon: <ClipboardCheck className="w-5 h-5 text-brand-orange" />,
      checks: [
        "100% visual surface finish inspection",
        "Tensile elongation & rebound elasticity check",
        "Compression set recovery verification",
        "Lot traceability & protective boxing",
      ],
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-24 py-12 lg:py-20">
      {/* 1. Quality Philosophy Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-brand-orange uppercase bg-orange-50 px-3 py-1 rounded-full border border-brand-orange/20">
                QUALITY MANAGEMENT SYSTEM
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Quality Built Into Every Stage, Not Just Inspected at the End
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              <p>
                In high-pressure hydraulic cylinders, chemical processing pipelines, and critical vibration isolation systems, component failure is not an option. A minor dimensional deviation of fractions of a millimeter or an inconsistent Shore A durometer can result in fluid leaks, pressure drops, or equipment downtime.
              </p>
              <p>
                At Formula Rub Tech, our quality assurance system enforces multi-stage inspection starting from raw polymer verification through compounding, in-process hydraulic press cycle monitoring, and final dimensional checks. Every batch produced in our Vasai works is designed to meet tight industrial tolerances.
              </p>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-3.5 rounded-xl bg-brand-surface border border-slate-200 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">Calibrated Digital Shore A Durometers</span>
              </div>
              <div className="p-3.5 rounded-xl bg-brand-surface border border-slate-200 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">Digital Vernier &amp; Micrometer Verification</span>
              </div>
              <div className="p-3.5 rounded-xl bg-brand-surface border border-slate-200 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">Batch Compound Traceability</span>
              </div>
              <div className="p-3.5 rounded-xl bg-brand-surface border border-slate-200 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">Dimensional Tolerances to ISO Standards</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-80 sm:h-[400px] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <Image
                src="/images/quality-inspection.jpg"
                alt="Quality Inspection and Dimensional Measurement"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-white/20 text-brand-navy text-xs sm:text-sm">
                <strong className="block font-bold">Measurement Bench:</strong>
                <span className="text-slate-600">Micron-level dimensional checking on precision vernier and optical gauges.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four-Stage Quality Assurance Workflow */}
      <section className="bg-brand-surface py-16 lg:py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
              STRUCTURED PROTOCOL
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy">
              Four-Stage Quality Assurance Framework
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every production lot undergoes structured inspection gates before receiving quality approval for packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {inspectionStages.map((stage) => (
              <div
                key={stage.step}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4 hover:border-brand-orange/40 hover:shadow-card-hover transition-all duration-300"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 border border-brand-orange/20 flex items-center justify-center">
                      {stage.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold tracking-widest text-brand-orange uppercase">
                        Stage {stage.step}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-brand-navy">
                        {stage.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-heading text-2xl font-extrabold text-slate-200">
                    {stage.step}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {stage.desc}
                </p>

                <div className="pt-2 space-y-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-brand-navy uppercase tracking-wider block mb-1">
                    Verified Parameters:
                  </span>
                  {stage.checks.map((chk, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                      <span>{chk}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Certificate of Analysis & Batch Report Request */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-navy to-brand-navy-light text-white p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
                COMPLIANCE &amp; DOCUMENTATION
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                Request Certificate of Analysis &amp; Inspection Reports
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Formula Rub Tech provides lot inspection documentation, durometer verification records, and material conformity certificates for industrial client procurement compliance.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Dimensional Inspection Data Sheets</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Shore A Durometer Hardness Logs</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Polymer Compound Identification</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-md transition-all cursor-pointer"
              >
                <span>Request Inspection Reports</span>
                <Send className="w-4 h-4" />
              </button>
              <Link
                href="/contact-us"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-heading font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                <span>Contact Quality Desk</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
