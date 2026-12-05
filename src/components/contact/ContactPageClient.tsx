"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  FileText,
  ShieldCheck,
  Building2,
  ExternalLink,
} from "lucide-react";
import { companyInfo } from "@/data/company";
import { productsData } from "@/data/products";
import { rubberMaterials } from "@/data/materials";

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  material: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  category: "Rubber O-Rings",
  material: "Silicone Rubber (VMQ)",
  message: "",
};

export default function ContactPageClient() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          sourcePage: "Contact Us Page",
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitStatus("success");
        setFormData(initialForm);
      } else {
        setSubmitStatus("error");
        setErrorMessage(data.message || "Failed to submit enquiry. Please call us directly.");
      }
    } catch {
      setSubmitStatus("error");
      setErrorMessage("Network error occurred. Please contact us via phone or WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber.replace("+", "")}?text=${encodeURIComponent(
    companyInfo.whatsappPrefillMessage
  )}`;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. Contact Information Cards Bar */}
      <section className="relative -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Factory Address */}
          <div className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-200/80 hover:border-[#E23008]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#E23008] mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
              Factory Location
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-3">
              Gala No. 26, 1st Floor, Rashmi Industrial Estate, Near Ruby Industrial Estate, Navghar,
              Vasai East, Dist. Palghar, Maharashtra – 401210.
            </p>
            <a
              href="https://maps.google.com/?q=Rashmi+Industrial+Estate+Navghar+Vasai+East"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E23008] hover:underline"
            >
              Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 2: Phone Numbers */}
          <div className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-200/80 hover:border-[#E23008]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#E23008] mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
              Direct Engineering Desk
            </h3>
            <p className="text-slate-500 text-xs mb-3">
              Speak directly with our technical production team:
            </p>
            <div className="space-y-1.5">
              {companyInfo.phoneNumbers.map((phone, idx) => (
                <a
                  key={idx}
                  href={`tel:${phone.raw}`}
                  className="block text-slate-800 font-semibold text-sm hover:text-[#E23008] transition-colors"
                >
                  {phone.display}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
              >
                <MessageCircle className="w-3.5 h-3.5" /> Instant WhatsApp Chat
              </a>
            </div>
          </div>

          {/* Card 3: Email Communication */}
          <div className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-200/80 hover:border-[#E23008]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#E23008] mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
              RFQ & Drawing Submissions
            </h3>
            <p className="text-slate-500 text-xs mb-3">
              Send technical 2D/3D CAD drawings, RFQs, and specifications:
            </p>
            <a
              href={`mailto:${companyInfo.email}`}
              className="font-medium text-slate-800 hover:text-[#E23008] text-sm break-all transition-colors block mb-3"
            >
              {companyInfo.email}
            </a>
            <p className="text-[11px] text-slate-400">
              Average response time: within 4 business hours.
            </p>
          </div>

          {/* Card 4: Operating Hours */}
          <div className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-200/80 hover:border-[#E23008]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#E23008] mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
              Working Hours
            </h3>
            <p className="text-slate-800 text-sm font-semibold mb-1">
              Monday – Saturday
            </p>
            <p className="text-slate-600 text-xs mb-3">9:00 AM – 7:30 PM IST</p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-full text-[11px] text-amber-800 font-medium">
              <span>Sunday: Factory Maintenance</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Section: Contact Form + Company Credibility Details */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Form (7 columns) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/60 border border-slate-200/90">
              <div className="mb-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-[#E23008] font-bold text-xs uppercase tracking-wider rounded-md border border-orange-100 mb-3">
                  Technical RFQ Form
                </span>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Request an Industrial Rubber Quotation
                </h2>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  Fill out the details below with your required component specifications, polymer grade,
                  or project requirements. Our manufacturing engineering team will get back to you promptly.
                </p>
              </div>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-emerald-900 text-sm">
                      Enquiry Received Successfully!
                    </h4>
                    <p className="text-emerald-700 text-xs mt-1">
                      Thank you for contacting Formula Rub Tech. Our engineering team in Vasai East will
                      review your specifications and get in touch with you shortly.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-red-900 text-sm">Submission Error</h4>
                    <p className="text-red-700 text-xs mt-1">{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Full Name <span className="text-[#E23008]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder=""
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E23008]/20 focus:border-[#E23008] transition-all bg-slate-50/50 hover:bg-white"
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder=""
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E23008]/20 focus:border-[#E23008] transition-all bg-slate-50/50 hover:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Email Address <span className="text-[#E23008]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder=""
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E23008]/20 focus:border-[#E23008] transition-all bg-slate-50/50 hover:bg-white"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Contact Number <span className="text-[#E23008]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder=""
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E23008]/20 focus:border-[#E23008] transition-all bg-slate-50/50 hover:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Product Category Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Product Category <span className="text-[#E23008]">*</span>
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E23008]/20 focus:border-[#E23008] transition-all bg-slate-50/50 hover:bg-white cursor-pointer"
                    >
                      {productsData.map((prod) => (
                        <option key={prod.id} value={prod.name}>
                          {prod.name}
                        </option>
                      ))}
                      <option value="Custom Moulded Component">Custom Moulded Component</option>
                      <option value="Custom Extruded Profile">Custom Extruded Profile</option>
                      <option value="Other / Multiple Items">Other / Multiple Items</option>
                    </select>
                  </div>

                  {/* Material Requirement Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Material Requirement <span className="text-[#E23008]">*</span>
                    </label>
                    <select
                      name="material"
                      value={formData.material}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E23008]/20 focus:border-[#E23008] transition-all bg-slate-50/50 hover:bg-white cursor-pointer"
                    >
                      {rubberMaterials.map((mat) => (
                        <option key={mat.id} value={`${mat.name} (${mat.code})`}>
                          {mat.name} ({mat.code})
                        </option>
                      ))}
                      <option value="Not Sure / Need Material Recommendation">
                        Not Sure / Need Material Recommendation
                      </option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Message / Project Requirements <span className="text-[#E23008]">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder=""
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E23008]/20 focus:border-[#E23008] transition-all bg-slate-50/50 hover:bg-white resize-none"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>ISO-standard confidentiality guaranteed.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#E23008] hover:bg-[#c92805] text-white font-bold text-sm rounded-xl shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column: Industrial Highlights & Custom Assistance (5 columns) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Box 1: Why Submit to Formula Rub Tech */}
              <div className="bg-[#0A1128] text-white rounded-3xl p-7 sm:p-8 relative overflow-hidden shadow-xl">
                <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-[#E23008]/15 blur-2xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-[#E23008] text-xs font-bold uppercase tracking-wider mb-3">
                    <Building2 className="w-4 h-4" /> Direct Manufacturing Partner
                  </div>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-4">
                    Fast-Track Engineering Assistance
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                    When you submit an RFQ to Formula Rub Tech, you connect directly with toolmakers and
                    rubber technologists — not third-party brokers.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-[#E23008] shrink-0 mt-0.5">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                          Custom Drawings & Sample Evaluation
                        </h4>
                        <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                          We accept CAD/PDF drawings, STEP files, or physical worn rubber samples for reverse engineering.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-[#E23008] shrink-0 mt-0.5">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                          Custom In-House Die & Mould Tooling
                        </h4>
                        <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                          In-house mould design and extrusion die manufacture shortens prototype lead time to 7–10 days.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-[#E23008] shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                          Material Test Certificates (COA)
                        </h4>
                        <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                          Every production lot is provided with hardness, tensile, and elongation test reports upon request.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] text-slate-400 block">Prefer WhatsApp?</span>
                      <span className="text-xs font-semibold text-slate-200">Chat with Technical Desk</span>
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Direct</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Box 2: Quick Contact FAQ */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h4 className="font-heading font-bold text-slate-900 text-sm mb-3">
                  Frequently Asked RFQ Questions
                </h4>
                <div className="space-y-3 text-xs text-slate-600">
                  <div>
                    <span className="font-semibold text-slate-800 block">
                      What is the minimum order quantity (MOQ)?
                    </span>
                    <span>
                      MOQs vary depending on whether the part requires a custom mould or standard extrusion tooling. We support pilot sample runs as well as bulk production batches.
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800 block">
                      Can you recommend the right polymer?
                    </span>
                    <span>
                      Yes! Simply inform us about operating temperatures, contact fluids (oil, acids, steam), and dynamic pressure conditions in the form message.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Google Maps Section */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/50 border border-slate-200/80">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[#E23008] text-xs font-bold uppercase tracking-wider">
                  Factory Location & Connectivity
                </span>
                <h3 className="font-heading font-bold text-slate-900 text-xl sm:text-2xl mt-1">
                  Vasai East Manufacturing Hub
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1">
                  Strategically situated near the Mumbai-Ahmedabad National Highway (NH 48) for rapid dispatch across India.
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Rashmi+Industrial+Estate+Navghar+Vasai+East"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors shrink-0"
              >
                <span>Get Driving Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200">
              <iframe
                title="Formula Rub Tech Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.587859344428!2d72.8436531758252!3d19.387010942078693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7a9504a43b2f5%3A0xe53bc9d960751919!2sRashmi%20Industrial%20Estate%2C%20Navghar%2C%20Vasai%20East%2C%20Vasai-Virar%2C%20Maharashtra%20401210!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[25%] contrast-105"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
