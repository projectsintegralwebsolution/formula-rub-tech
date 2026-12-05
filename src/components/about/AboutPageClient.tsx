"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Factory,
  CheckCircle2,
  Target,
  Compass,
  ShieldCheck,
  ArrowRight,
  Layers,
  Cpu,
  PhoneCall,
  Clock,
  MapPin,
  Award,
} from "lucide-react";
import { companyInfo } from "@/data/company";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

export default function AboutPageClient() {
  const { openEnquiryModal } = useEnquiryModal();

  const coreValues = [
    {
      title: "Precision Engineering",
      desc: "Tight dimensional tolerance adherence, flash-free parting lines, and repeatable Shore A durometers.",
      icon: <Cpu className="w-6 h-6 text-brand-orange" />,
    },
    {
      title: "Material Versatility",
      desc: "In-house compounding across 8 industrial elastomers tailored to chemical, thermal, and mechanical environments.",
      icon: <Layers className="w-6 h-6 text-brand-orange" />,
    },
    {
      title: "Quality Discipline",
      desc: "Strict multi-stage inspection from raw polymer specific gravity to final finished batch dimensional verification.",
      icon: <ShieldCheck className="w-6 h-6 text-brand-orange" />,
    },
    {
      title: "Customer-Centric Tooling",
      desc: "Direct translation of customer 2D/3D engineering CAD drawings and physical components into dedicated production tooling.",
      icon: <Factory className="w-6 h-6 text-brand-orange" />,
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-24 py-12 lg:py-20">
      {/* 1. Company Profile & Journey */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-brand-orange uppercase bg-orange-50 px-3 py-1 rounded-full border border-brand-orange/20">
                COMPANY BACKGROUND &amp; PROFILE
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Industrial Rubber Manufacturing Established in Vasai-Virar Since 2017
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              <p>
                Founded in 2017 by <strong className="text-brand-navy font-semibold">{companyInfo.founder}</strong>, Formula Rub Tech was established to address the critical need for precision-moulded and continuously extruded rubber components across Indian and international manufacturing industries.
              </p>
              <p>
                Operating from our specialized manufacturing facility in <strong className="text-brand-navy font-semibold">Vasai East, Palghar (Maharashtra)</strong>, we combine material compounding science, modern hydraulic compression presses, and continuous extrusion lines to formulate dependable sealing, damping, and insulation solutions.
              </p>
              <p>
                From custom O-rings and heavy anti-vibration mountings to fabric-reinforced diaphragms and complex weather-strip profiles, our manufacturing is rooted in engineering rigour and strict adherence to ISO quality benchmarks.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-brand-surface border border-slate-200">
                <span className="block font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">2017</span>
                <span className="text-xs text-slate-500 font-medium">Year Established</span>
              </div>
              <div className="p-4 rounded-xl bg-brand-surface border border-slate-200">
                <span className="block font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">8+</span>
                <span className="text-xs text-slate-500 font-medium">Polymers Formulated</span>
              </div>
              <div className="p-4 rounded-xl bg-brand-surface border border-slate-200 col-span-2 sm:col-span-1">
                <span className="block font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">9</span>
                <span className="text-xs text-slate-500 font-medium">Product Lines</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative h-80 sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <Image
                src="/images/factory-about.jpg"
                alt="Formula Rub Tech Production Facility"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-white/20 text-brand-navy text-xs sm:text-sm">
                <strong className="block font-bold">Manufacturing Works:</strong>
                <span className="text-slate-600">Rashmi Industrial Estate, Navghar, Vasai East, Maharashtra</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision and Mission */}
      <section className="bg-brand-surface py-16 lg:py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Vision Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">OUR VISION</span>
                <h3 className="font-heading text-2xl font-bold text-brand-navy">
                  Setting the Benchmark in Precision Rubber Solutions
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  To be recognized as India's most dependable and technically proficient manufacturer of custom-moulded and extruded industrial rubber components, providing global-standard quality, material integrity, and precision tooling for mission-critical engineering applications.
                </p>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-brand-navy">
                <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                <span>Reliability, Dimensional Rigour &amp; Material Integrity</span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-brand-blue/20 flex items-center justify-center text-brand-blue">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold tracking-widest text-brand-blue uppercase">OUR MISSION</span>
                <h3 className="font-heading text-2xl font-bold text-brand-navy">
                  Precision Engineering from Concept to Delivery
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  To deliver dependable elastomeric components by seamlessly combining in-house polymer compounding, precise hydraulic compression moulding, continuous profile extrusion, and rigorous multi-stage quality verification—empowering our industrial clients with zero-leak performance and long service life.
                </p>
              </div>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-brand-navy">
                <CheckCircle2 className="w-4 h-4 text-brand-blue" />
                <span>Engineering Collaboration &amp; Rapid Custom Tooling</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Manufacturing Values & Expertise */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
            WHY FORMULA RUB TECH
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Engineered Capabilities. Precision in Every Component.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our established production infrastructure combines multi-polymer compounding, precision die machining, and high-tonnage moulding.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-brand-orange/40 hover:shadow-card-hover transition-all duration-300 space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-50 border border-brand-orange/15 flex items-center justify-center">
                {val.icon}
              </div>
              <h4 className="font-heading text-lg font-bold text-brand-navy">
                {val.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quality Commitment */}
      <section className="bg-brand-navy-deep text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
                QUALITY ASSURANCE PHILOSOPHY
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                Quality Is Built Into Every Stage, Not Just Inspected at the End
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                Reliability in high-pressure fluid sealing and critical vibration damping demands uncompromising quality controls. We inspect incoming polymers, control hydraulic press cycle parameters, and conduct 100% dimensional verifications against customer drawings.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>ISO Manufacturing Guidelines</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Batch Hardness &amp; Specific Gravity Verification</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Complete Material Traceability</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/quality-assurance"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-md transition-colors"
              >
                <span>Explore Quality System</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-heading font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors cursor-pointer"
              >
                <span>Request Technical Quote</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-brand-surface border border-slate-200 text-center space-y-6">
          <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
            CONNECT WITH FORMULA RUB TECH
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy max-w-2xl mx-auto">
            Ready to Partner with an Established Rubber Manufacturer?
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Contact our engineering desk to discuss your component specifications, request elastomer samples, or commission custom tooling.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-heading font-bold text-sm text-white bg-brand-orange hover:bg-brand-orange-dark shadow-md transition-all cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-heading font-bold text-sm text-brand-navy bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              <span>Visit Contact Us Page</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
