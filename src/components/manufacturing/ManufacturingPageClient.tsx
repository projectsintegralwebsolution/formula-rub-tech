"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Factory,
  CheckCircle2,
  SlidersHorizontal,
  Repeat,
  Compass,
  Wrench,
  ArrowRight,
  ShieldCheck,
  Send,
  Cpu,
  Layers,
} from "lucide-react";
import { manufacturingCapabilities } from "@/data/machinery";
import { rubberMaterials } from "@/data/materials";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

export default function ManufacturingPageClient() {
  const { openEnquiryModal } = useEnquiryModal();

  const workflowSteps = [
    {
      step: "01",
      title: "Drawing Evaluation & CAD Analysis",
      desc: "Our engineering desk analyzes customer 2D/3D CAD drawings, dimensional tolerances, and operating chemical/thermal requirements.",
    },
    {
      step: "02",
      title: "In-House Tooling & Die Machining",
      desc: "Precision machining of multi-cavity compression molds or continuous extrusion dies with flash-free parting lines.",
    },
    {
      step: "03",
      title: "Polymer Compounding & Mastication",
      desc: "Accurate batch mixing of raw elastomers, vulcanizers, and carbon black across two-roll mills for consistent Shore A hardness.",
    },
    {
      step: "04",
      title: "Moulding & Thermal Vulcanization",
      desc: "High-tonnage hydraulic compression moulding and heated continuous extrusion lines delivering uniform thermal cure.",
    },
    {
      step: "05",
      title: "Deflashing, Trimming & Post-Cure",
      desc: "Careful manual and cryogenic deflashing followed by post-curing to optimize physical elasticity and tensile properties.",
    },
    {
      step: "06",
      title: "Multi-Stage Quality Inspection",
      desc: "Final dimensional verification via digital verniers and durometer Shore A testing before protective packaging and dispatch.",
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-24 py-12 lg:py-20">
      {/* 1. Manufacturing Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-brand-orange uppercase bg-orange-50 px-3 py-1 rounded-full border border-brand-orange/20">
                PRODUCTION INFRASTRUCTURE
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Modern Hydraulic Moulding &amp; Continuous Profile Extrusions
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              <p>
                At Formula Rub Tech, our manufacturing facility in <strong className="text-brand-navy font-semibold">Vasai East, Palghar</strong> is designed for high-precision, repeatable elastomeric component production. We integrate in-house toolroom machining, heavy-duty mixing mills, modern hydraulic compression presses, and continuous extrusion lines under one roof.
              </p>
              <p>
                Whether you require high-volume production runs of standard O-rings, custom continuous profiles, or specialized high-tonnage rubber-to-metal bonded mounts, our machinery handles both compact pilot batches and large-scale industrial orders with uncompromising dimensional accuracy.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-3.5 rounded-xl bg-brand-surface border border-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">High-Tonnage Hydraulic Compression Presses</span>
              </div>
              <div className="p-3.5 rounded-xl bg-brand-surface border border-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">Continuous Heated Extrusion Lines</span>
              </div>
              <div className="p-3.5 rounded-xl bg-brand-surface border border-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">Two-Roll Open Mixing Mills for Compounding</span>
              </div>
              <div className="p-3.5 rounded-xl bg-brand-surface border border-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">In-House Die &amp; Tooling Fabrication</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-80 sm:h-[400px] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <Image
                src="/images/machinery-hydraulic-press.jpg"
                alt="Hydraulic Compression Moulding Press"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-white/20 text-brand-navy text-xs sm:text-sm">
                <strong className="block font-bold">Hydraulic Compression Moulding:</strong>
                <span className="text-slate-600">Multi-cavity high-tonnage heated platen presses ensuring flash-free curing.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Machinery & Capabilities (4 Pillars) */}
      <section className="bg-brand-surface py-16 lg:py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
              PLANT MACHINERY &amp; SYSTEMS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy">
              Core Manufacturing Capabilities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore the dedicated manufacturing systems powering Formula Rub Tech's precision components.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {manufacturingCapabilities.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:border-brand-orange/40 hover:shadow-card-hover transition-all duration-300"
              >
                <div className="relative h-60 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-white/95 border border-slate-200 text-xs font-bold text-brand-navy shadow-xs">
                    {item.tag}
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold text-brand-orange tracking-wider uppercase">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-brand-navy">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {item.description}
                    </p>

                    <div className="pt-2 space-y-2 border-t border-slate-100">
                      {item.capabilities.map((cap, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => openEnquiryModal()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-brand-orange transition-colors cursor-pointer"
                    >
                      <span>Inquire About {item.name} Capacity</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. End-to-End Manufacturing Workflow (6 Steps) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
            END-TO-END PROCESS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy">
            Our Manufacturing &amp; Tooling Workflow
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            From initial CAD drawing verification to final batch dispatch, every stage follows structured engineering discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workflowSteps.map((ws, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-brand-orange/40 hover:shadow-card-hover transition-all duration-300 space-y-3 relative group"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-heading text-3xl font-extrabold text-slate-200 group-hover:text-brand-orange/30 transition-colors">
                  {ws.step}
                </span>
                <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">
                  Stage {idx + 1}
                </span>
              </div>
              <h4 className="font-heading text-lg font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                {ws.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {ws.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Custom Rubber Tooling Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-navy to-brand-navy-light text-white p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
                TAILORED TO YOUR ENGINEERING DRAWINGS
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                Have a Complex Part or Proprietary Cross-Section?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Formula Rub Tech's in-house tooling capabilities allow us to machine custom multi-cavity dies, extruded profile dies, and custom stamping tooling within rapid turnarounds. We formulate specialized durometers from Shore 30 A to 90 A.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>CAD DWG/DXF/STEP File Evaluation</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Physical Sample Reverse Engineering</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Pilot Batch Testing</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal("Other / Custom Requirement")}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-md transition-all cursor-pointer"
              >
                <span>Request Custom Tooling Quote</span>
                <Send className="w-4 h-4" />
              </button>
              <Link
                href="/products"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-heading font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                <span>View Products Catalogue</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
