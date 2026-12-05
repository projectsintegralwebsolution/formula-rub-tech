"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Check,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Flame,
  Droplets,
  SunMedium,
  Wind,
  Layers,
  Cog,
  Wrench,
  Car,
  Building2,
  Factory,
  Zap,
  PhoneCall,
  HelpCircle,
  Sliders,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { rubberMaterials } from "@/data/materials";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { companyInfo } from "@/data/company";

// Material technical details mapped for comprehensive cards and comparison
interface MaterialDetail {
  id: string;
  name: string;
  code: string;
  badge: string;
  shortDesc: string;
  image: string;
  icon: string;
  keyProperties: string[];
  bestSuitedFor: string;
  recommendedProducts: { title: string; href: string }[];
  ratings: {
    tempResistance: string;
    oilResistance: string;
    chemicalResistance: string;
    weatherOzone: string;
    mechanicalResilience: string;
  };
}

const detailedMaterials: MaterialDetail[] = [
  {
    id: "nr",
    name: "Natural Rubber",
    code: "NR (Polyisoprene)",
    badge: "High Elasticity & Resilience",
    shortDesc:
      "A high-elasticity elastomer characterized by outstanding mechanical tensile strength, dynamic fatigue recovery, and exceptional tear endurance.",
    image: "/images/anti-vibrators.jpg",
    icon: "Layers",
    keyProperties: [
      "Superior tensile strength and high dynamic elongation",
      "Exceptional rebound elasticity and low mechanical hysteresis",
      "Robust resistance to tearing, gouging, and friction fatigue",
      "Excellent vibration absorption and shock dampening",
    ],
    bestSuitedFor:
      "Anti-vibration mounts, heavy-duty machine buffer pads, automotive suspension bushes, impact buffers.",
    recommendedProducts: [
      { title: "Anti-Vibrators & Mounts", href: "/products/anti-vibrators-mounts" },
      { title: "Rubber Pads", href: "/products/rubber-pads" },
      { title: "Rubber Sheets", href: "/products/rubber-sheets" },
    ],
    ratings: {
      tempResistance: "Moderate",
      oilResistance: "Poor (Non-resistant to fuels)",
      chemicalResistance: "Moderate (Dilute acids/bases)",
      weatherOzone: "Fair",
      mechanicalResilience: "Outstanding",
    },
  },
  {
    id: "silicone",
    name: "Silicone Rubber",
    code: "VMQ (Silicone Polymer)",
    badge: "Broad Thermal Stability",
    shortDesc:
      "An inorganic synthetic elastomer retaining flexibility, dielectric insulation, and chemical stability across extreme heat and deep freeze cycles.",
    image: "/images/rubber-profiles.jpg",
    icon: "Sparkles",
    keyProperties: [
      "Broad operating temperature envelope across extreme thermal bands",
      "High dielectric insulation and electrical arc resistance",
      "Completely inert to ozone oxidation, ultraviolet rays, and moisture",
      "Non-toxic, physiological neutrality, and food-grade safety",
    ],
    bestSuitedFor:
      "Thermal oven gaskets, high-voltage electrical enclosures, medical seals, flexible expansion boots, food-contact parts.",
    recommendedProducts: [
      { title: "Rubber Profiles", href: "/products/rubber-profiles" },
      { title: "Rubber Bellows", href: "/products/rubber-bellows" },
      { title: "Rubber O-Rings", href: "/products/rubber-o-rings" },
    ],
    ratings: {
      tempResistance: "Outstanding",
      oilResistance: "Moderate",
      chemicalResistance: "Good",
      weatherOzone: "Outstanding",
      mechanicalResilience: "Moderate",
    },
  },
  {
    id: "nbr",
    name: "Nitrile Rubber",
    code: "NBR (Buna-N / Acrylonitrile)",
    badge: "Petroleum & Fuel Workhorse",
    shortDesc:
      "The premier synthetic elastomer for applications requiring continuous submersion in petroleum-based oils, fuels, grease, and hydraulic fluids.",
    image: "/images/rubber-o-rings.jpg",
    icon: "Droplets",
    keyProperties: [
      "Outstanding resistance to petroleum oils, diesel, fuels, and mineral greases",
      "Low compression set under sustained mechanical pressures",
      "High abrasion endurance and mechanical shear performance",
      "Excellent sealing integrity in static and dynamic hydraulic cylinders",
    ],
    bestSuitedFor:
      "Hydraulic O-rings, reciprocating U-seals, oil seals, fuel line gaskets, pump diaphragms.",
    recommendedProducts: [
      { title: "Rubber O-Rings", href: "/products/rubber-o-rings" },
      { title: "Rubber U-Seals", href: "/products/rubber-u-seals" },
      { title: "Rubber Gaskets", href: "/products/rubber-gaskets" },
    ],
    ratings: {
      tempResistance: "Good",
      oilResistance: "Outstanding",
      chemicalResistance: "Good (Hydrocarbons)",
      weatherOzone: "Fair",
      mechanicalResilience: "Very Good",
    },
  },
  {
    id: "epdm",
    name: "EPDM Rubber",
    code: "EPDM (Ethylene Propylene)",
    badge: "Outdoor & Steam Specialist",
    shortDesc:
      "A terpolymer elastomer offering superior resistance to atmospheric ozone, intense ultraviolet sunlight, pressurized steam, and hot water.",
    image: "/images/rubber-profiles.jpg",
    icon: "SunMedium",
    keyProperties: [
      "Exceptional resistance to environmental weathering, ozone, and solar UV radiation",
      "High structural stability in pressurized steam and boiling water",
      "Excellent resistance to brake fluids, phosphate esters, and mild alkalis",
      "High electrical resistivity for outdoor electrical switchgear",
    ],
    bestSuitedFor:
      "Continuous extruded door/window profiles, cooling hoses, outdoor electrical gaskets, steam pipe seals.",
    recommendedProducts: [
      { title: "Rubber Profiles", href: "/products/rubber-profiles" },
      { title: "Rubber Gaskets", href: "/products/rubber-gaskets" },
      { title: "Rubber Sheets", href: "/products/rubber-sheets" },
    ],
    ratings: {
      tempResistance: "Very Good",
      oilResistance: "Poor (Non-petroleum compatible)",
      chemicalResistance: "Excellent (Polar chemicals, acids)",
      weatherOzone: "Outstanding",
      mechanicalResilience: "Good",
    },
  },
  {
    id: "neoprene",
    name: "Neoprene Rubber",
    code: "CR (Chloroprene Polymer)",
    badge: "Balanced All-Round Durability",
    shortDesc:
      "A versatile multi-purpose elastomer balancing moderate oil resistance, weatherproofing, structural toughness, and inherent flame self-extinction.",
    image: "/images/rubber-gaskets.jpg",
    icon: "ShieldCheck",
    keyProperties: [
      "Balanced endurance against moderate oils, greases, and industrial chemicals",
      "High resistance to outdoor sunlight, atmospheric ozone, and marine seawater",
      "Self-extinguishing flame resistance properties",
      "Exceptional mechanical bonding to metallic and fabric reinforcements",
    ],
    bestSuitedFor:
      "Industrial expansion joints, outdoor weather seals, marine bumpers, HVAC vibration isolators, bearing pads.",
    recommendedProducts: [
      { title: "Rubber Gaskets", href: "/products/rubber-gaskets" },
      { title: "Rubber Bellows", href: "/products/rubber-bellows" },
      { title: "Rubber Sheets", href: "/products/rubber-sheets" },
    ],
    ratings: {
      tempResistance: "Good",
      oilResistance: "Moderate to Good",
      chemicalResistance: "Good",
      weatherOzone: "Very Good",
      mechanicalResilience: "Very Good",
    },
  },
  {
    id: "viton",
    name: "Viton / FKM",
    code: "FKM (Fluoroelastomer)",
    badge: "Severe Duty & Harsh Chemicals",
    shortDesc:
      "A high-performance fluorinated elastomer providing unmatched resistance to aggressive chemicals, concentrated acids, aromatic fuels, and severe thermal stresses.",
    image: "/images/rubber-o-rings.jpg",
    icon: "Flame",
    keyProperties: [
      "Exceptional chemical inertness against concentrated acids, solvents, and fuels",
      "Superior structural integrity and sealing resilience at elevated temperatures",
      "Minimal gas permeation and vacuum retention capability",
      "Immune to oxidation, weathering, and harsh industrial environments",
    ],
    bestSuitedFor:
      "Chemical processing valve seals, refinery pipe gaskets, high-spec automotive fuel injectors, severe-duty O-rings.",
    recommendedProducts: [
      { title: "Rubber O-Rings", href: "/products/rubber-o-rings" },
      { title: "Rubber Gaskets", href: "/products/rubber-gaskets" },
      { title: "Rubber Diaphragms", href: "/products/rubber-diaphragms" },
    ],
    ratings: {
      tempResistance: "Outstanding",
      oilResistance: "Outstanding",
      chemicalResistance: "Outstanding",
      weatherOzone: "Outstanding",
      mechanicalResilience: "Good",
    },
  },
  {
    id: "sbr",
    name: "SBR Rubber",
    code: "SBR (Styrene-Butadiene)",
    badge: "Economical Abrasion Resistance",
    shortDesc:
      "A cost-effective general-purpose synthetic copolymer delivering high abrasion endurance, mechanical toughness, and impact absorption under deadweight loads.",
    image: "/images/rubber-pads.jpg",
    icon: "Cog",
    keyProperties: [
      "Outstanding abrasion and mechanical friction wear resistance",
      "Reliable deadweight compression set recovery under static loading",
      "Economical elastomer formulation for high-volume component production",
      "Strong impact dampening and physical cushioning capabilities",
    ],
    bestSuitedFor:
      "Heavy industrial machinery pads, conveyor skirting, loading dock buffers, structural vibration cushions.",
    recommendedProducts: [
      { title: "Rubber Pads", href: "/products/rubber-pads" },
      { title: "Rubber Sheets", href: "/products/rubber-sheets" },
      { title: "Anti-Vibrators & Mounts", href: "/products/anti-vibrators-mounts" },
    ],
    ratings: {
      tempResistance: "Moderate",
      oilResistance: "Poor",
      chemicalResistance: "Fair",
      weatherOzone: "Moderate",
      mechanicalResilience: "Very Good",
    },
  },
  {
    id: "butyl",
    name: "Butyl Rubber",
    code: "IIR (Isobutylene Isoprene)",
    badge: "Low Gas Permeation Barrier",
    shortDesc:
      "A specialized synthetic copolymer known for exceptionally low gas and moisture permeability, vibration damping, and resistance to polar fluids.",
    image: "/images/rubber-diaphragm.png",
    icon: "Wind",
    keyProperties: [
      "Lowest gas, air, and vapor permeability rate among common elastomers",
      "High mechanical vibration absorption and kinetic energy dissipation",
      "Excellent resistance to mineral acids, alkalis, and ozone degradation",
      "Superior environmental aging stability under pressure",
    ],
    bestSuitedFor:
      "Pressure diaphragm membranes, pneumatic bladder seals, vacuum system gaskets, pharmaceutical closures.",
    recommendedProducts: [
      { title: "Rubber Diaphragms", href: "/products/rubber-diaphragms" },
      { title: "Rubber Bellows", href: "/products/rubber-bellows" },
      { title: "Rubber Gaskets", href: "/products/rubber-gaskets" },
    ],
    ratings: {
      tempResistance: "Good",
      oilResistance: "Poor",
      chemicalResistance: "Very Good (Acids & alkalis)",
      weatherOzone: "Outstanding",
      mechanicalResilience: "Moderate (High Damping)",
    },
  },
];

const industriesList = [
  {
    name: "Automotive & Transportation",
    icon: <Car className="w-5 h-5 text-[#E23008]" />,
    role: "Fuel Sealing & Engine Damping",
    polymers: "NBR, Silicone, EPDM, Viton",
    desc: "Components engineered for fuel resistance, engine compartment thermal stability, and road vibration isolation.",
  },
  {
    name: "Industrial Hydraulics & Machinery",
    icon: <Cog className="w-5 h-5 text-[#E23008]" />,
    role: "High-Pressure Hydraulic Sealing",
    polymers: "NBR, Polyurethane, Viton, NR",
    desc: "Reciprocating rod and piston seals, high-pressure O-rings, and heavy plant buffer stops.",
  },
  {
    name: "Heavy Engineering & Plants",
    icon: <Wrench className="w-5 h-5 text-[#E23008]" />,
    role: "Resonance Isolation & Cushioning",
    polymers: "Natural Rubber, SBR, Neoprene",
    desc: "Durable elastomeric mounts and buffer blocks isolating heavy rotating machinery harmonics.",
  },
  {
    name: "Electrical Panels & Enclosures",
    icon: <Zap className="w-5 h-5 text-[#E23008]" />,
    role: "IP-Rated Enclosure Weatherproofing",
    polymers: "Silicone, EPDM, Neoprene",
    desc: "Continuous extruded profiles providing moisture exclusion and high dielectric electrical insulation.",
  },
  {
    name: "Construction & Infrastructure",
    icon: <Building2 className="w-5 h-5 text-[#E23008]" />,
    role: "Architectural Joint Expansion",
    polymers: "EPDM, Neoprene, SBR",
    desc: "Weatherproofing profiles, bridge bearing pads, and expansion joint seals resistant to UV and weathering.",
  },
  {
    name: "Chemical Processing & Marine",
    icon: <Factory className="w-5 h-5 text-[#E23008]" />,
    role: "Corrosive Chemical & Seawater Inertness",
    polymers: "Viton (FKM), Butyl, Neoprene",
    desc: "Severe-duty valve seals, pipe gaskets, and diaphragms resistant to mineral acids and saline corrosion.",
  },
];

const faqs = [
  {
    q: "How do I choose between Nitrile (NBR) and Viton (FKM) for oil sealing applications?",
    a: "Nitrile (NBR) is the industry workhorse for petroleum oils, hydraulic fluids, and greases within standard operating temperatures up to 100°C to 120°C. If your application involves elevated temperatures, synthetic diester fluids, aromatic fuels, or aggressive chemical additives, Viton (FKM) provides superior structural integrity and minimal swelling.",
  },
  {
    q: "Why is EPDM rubber preferred for outdoor and steam environments?",
    a: "EPDM has a saturated polymer backbone that makes it virtually immune to ozone attack, ultraviolet radiation, and outdoor weathering. It also exhibits superior resistance to polar fluids, pressurized steam, and hot water. However, EPDM must never be used with petroleum oils or mineral greases.",
  },
  {
    q: "What is the difference between Natural Rubber and Silicone for vibration isolation?",
    a: "Natural Rubber (NR) has superior dynamic tensile strength, high tear resistance, and rapid mechanical rebound, making it ideal for heavy deadweight machinery mounts and automotive suspension bushes. Silicone Rubber is selected when vibration damping is required at extreme temperatures where Natural Rubber would stiffen or oxidize.",
  },
  {
    q: "Can Formula Rub Tech formulate custom rubber hardness (Shore A)?",
    a: "Yes. In our Vasai East facility, we custom-compound rubber formulations across a durometer hardness spectrum from Shore 30 A (soft, conformable sponge/bellows) to Shore 90 A (rigid hydraulic U-seals and buffer pads), tailoring tensile strength and elongation to your exact engineering requirements.",
  },
  {
    q: "Can you provide Material Test Certificates (COA) with dispatched components?",
    a: "Yes. Formula Rub Tech provides batch-specific Certificates of Analysis upon request. Testing covers Shore A hardness, tensile strength, elongation at break, specific gravity, and compression set recovery, verified using calibrated workshop test equipment.",
  },
  {
    q: "What technical parameters are needed for Formula Rub Tech to recommend the best rubber compound?",
    a: "To recommend the ideal elastomer, our technical desk needs: 1) Minimum and maximum operating temperatures; 2) Contact media (oil, water, steam, acids, fuels); 3) Pressure conditions (static or dynamic); 4) Durometer hardness or flexibility expectations; and 5) Environmental exposure (outdoor sunlight, ozone, indoor enclosure).",
  },
];

export default function MaterialsPageClient() {
  const { openEnquiryModal } = useEnquiryModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. Introduction Section: Selecting the Right Rubber Material */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#E23008] bg-orange-50 border border-orange-200/60">
              Polymer Engineering &amp; Compounding
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Selecting the Right Rubber Material for Every Application
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Industrial rubber components operate under diverse environmental stresses. The performance and longevity of any seal, gasket, or mount depend primarily on matching the polymer compound to its operating environment.
            </p>
          </div>

          {/* 4 Pillars of Material Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:border-[#E23008]/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-100/60 text-[#E23008] flex items-center justify-center mb-4">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
                Thermal Operating Envelope
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Elastomers must withstand thermal limits without hardening, decomposing, or losing compression sealing force.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:border-[#E23008]/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-100/60 text-[#E23008] flex items-center justify-center mb-4">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
                Fluid &amp; Chemical Exposure
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Immersion in petroleum fuels, synthetic hydraulic oils, acids, solvents, or steam dictates chemical resistance needs.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:border-[#E23008]/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-100/60 text-[#E23008] flex items-center justify-center mb-4">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
                Mechanical Load &amp; Durometer
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Shore A hardness, tensile strength, tear resistance, and compression recovery govern dynamic sealing and dampening.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:border-[#E23008]/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-100/60 text-[#E23008] flex items-center justify-center mb-4">
                <SunMedium className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
                Ozone &amp; Weather Exposure
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Atmospheric ozone, solar ultraviolet degradation, and outdoor moisture require specialized polymer backbones like EPDM.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Available Rubber Materials (8 Comprehensive Cards) */}
      <section id="all-materials" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[#E23008] text-xs font-bold uppercase tracking-wider block mb-1">
                Formulated &amp; Compounded in Vasai Works
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
                8 Core Industrial Rubber Materials
              </h2>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm max-w-md">
              Each material is precision-compounded in-house for custom Shore A hardness, tensile resilience, and application-specific tolerances.
            </p>
          </div>

          {/* Cards Grid: 2 columns on desktop, 1 on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {detailedMaterials.map((mat) => (
              <div
                key={mat.id}
                id={`material-${mat.id}`}
                className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group hover:border-[#E23008]/40"
              >
                {/* Header with visual & badge */}
                <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-slate-200 overflow-hidden shrink-0 shadow-sm flex items-center justify-center p-2">
                      <Image
                        src={mat.image}
                        alt={`${mat.name} Industrial Component Visual`}
                        fill
                        sizes="80px"
                        className="object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E23008]/10 text-[#E23008] mb-1">
                        {mat.badge}
                      </span>
                      <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 group-hover:text-[#E23008] transition-colors">
                        {mat.name}
                      </h3>
                      <span className="text-xs font-semibold text-slate-500 block">
                        {mat.code}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEnquiryModal("Other / Custom Requirement", mat.name)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E23008] hover:bg-[#c92805] text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all shrink-0 cursor-pointer self-start sm:self-auto"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card Content Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {mat.shortDesc}
                    </p>

                    {/* Key Properties */}
                    <div className="mb-5">
                      <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-800 mb-2.5">
                        Key Engineering Properties
                      </h4>
                      <ul className="space-y-2">
                        {mat.keyProperties.map((prop, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{prop}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Industrial Applications */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                      <h4 className="font-heading text-[11px] font-bold uppercase tracking-wider text-slate-700">
                        Common Industrial Applications:
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {mat.bestSuitedFor}
                      </p>
                    </div>
                  </div>

                  {/* Recommended Components Links */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] text-slate-400 font-semibold mr-1">
                      Moulded Components:
                    </span>
                    {mat.recommendedProducts.map((prod, idx) => (
                      <Link
                        key={idx}
                        href={prod.href}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 hover:text-[#E23008] hover:border-[#E23008]/40 transition-colors"
                      >
                        <span>{prod.title}</span>
                        <ArrowRight className="w-2.5 h-2.5 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Section 4: Material Comparison Matrix */}
      <section className="py-16 md:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-[#E23008] text-xs font-bold uppercase tracking-wider block mb-1">
              Comparative Technical Guide
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
              Rubber Material Performance Comparison
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Compare qualitative resistance ratings across essential engineering criteria to evaluate the ideal polymer for your operating environment.
            </p>
          </div>

          {/* Responsive Scrollable Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-slate-900 text-white font-heading font-bold text-xs uppercase tracking-wider">
                  <th className="py-4 px-4 sm:px-6 border-b border-slate-800">Elastomer</th>
                  <th className="py-4 px-4 border-b border-slate-800">Temperature Resistance</th>
                  <th className="py-4 px-4 border-b border-slate-800">Petroleum &amp; Fuel</th>
                  <th className="py-4 px-4 border-b border-slate-800">Chemical &amp; Acid</th>
                  <th className="py-4 px-4 border-b border-slate-800">Weather &amp; Ozone</th>
                  <th className="py-4 px-4 border-b border-slate-800">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {detailedMaterials.map((mat, idx) => (
                  <tr
                    key={mat.id}
                    className={`hover:bg-orange-50/40 transition-colors ${
                      idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                    }`}
                  >
                    <td className="py-4 px-4 sm:px-6 font-semibold text-slate-900">
                      <div className="font-bold text-sm text-[#0A1128]">{mat.name}</div>
                      <div className="text-[11px] text-slate-500 font-normal">{mat.code}</div>
                    </td>
                    <td className="py-4 px-4 text-slate-700">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 font-medium text-xs">
                        {mat.ratings.tempResistance}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-700">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 font-medium text-xs">
                        {mat.ratings.oilResistance}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-700">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 font-medium text-xs">
                        {mat.ratings.chemicalResistance}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-700">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 font-medium text-xs">
                        {mat.ratings.weatherOzone}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => openEnquiryModal("Other / Custom Requirement", mat.name)}
                        className="text-xs font-bold text-[#E23008] hover:text-[#c92805] underline hover:no-underline cursor-pointer"
                      >
                        Enquire
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Section 5: Material Selection Assistance */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0A1128] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
            <div className="absolute -right-10 -bottom-10 w-72 h-72 rounded-full bg-[#E23008]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-[#E23008]">
                  <HelpCircle className="w-4 h-4 text-[#E23008]" /> Technical Engineering Desk
                </span>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                  Need Help Choosing the Right Rubber Material?
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Rubber material selection depends on your exact operational conditions, medium concentration, fluid temperature envelope, and mechanical cycle speeds. Share your application parameters with our engineering team for polymer recommendation.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>In-House Compounding Advice</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Custom Shore A Hardness</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Sample Test Batches</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E23008] hover:bg-[#c92805] text-white font-bold text-sm rounded-xl shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
                >
                  <span>Request Material Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`tel:${companyInfo.phoneNumbers[0].raw}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/15 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#E23008]" />
                  <span>Call: {companyInfo.phoneNumbers[0].display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section 6: Industries We Serve */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
            <span className="text-[#E23008] text-xs font-bold uppercase tracking-wider block">
              Cross-Sector Expertise
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Formula Rub Tech provides tailored elastomeric formulations engineered to meet regulatory and performance demands across industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesList.map((ind, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:border-[#E23008]/40 hover:bg-white transition-all shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-orange-100/60 flex items-center justify-center mb-4">
                    {ind.icon}
                  </div>
                  <h3 className="font-heading font-bold text-slate-900 text-base mb-1">
                    {ind.name}
                  </h3>
                  <span className="text-[11px] font-semibold text-[#E23008] block mb-2">
                    {ind.role}
                  </span>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {ind.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200/60">
                  <span className="text-[11px] text-slate-400 block font-semibold mb-1">
                    Key Polymers Used:
                  </span>
                  <span className="text-xs font-bold text-slate-700">{ind.polymers}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Section 7: Frequently Asked Questions */}
      <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[#E23008] text-xs font-bold uppercase tracking-wider block">
              Knowledge Base
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
              Frequently Asked Questions About Rubber Materials
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Clear answers from our rubber technologists on polymer selection, chemical resistance, and tooling parameters.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#E23008]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Section 8: Final Enquiry CTA */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-[#E23008] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Ready for Production
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Find the Right Rubber Material for Your Requirements
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Whether your project requires high-temperature silicone bellows, fuel-resistant Viton O-rings, or outdoor EPDM profiles, Formula Rub Tech compounds to your exact technical specifications.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-heading font-bold text-sm sm:text-base text-white bg-[#E23008] hover:bg-[#c92805] shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-heading font-semibold text-sm sm:text-base text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <span>Explore Products Catalogue</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
