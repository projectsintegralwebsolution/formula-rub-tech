import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us & Request RFQ | Formula Rub Tech Vasai East",
  description:
    "Contact Formula Rub Tech for industrial rubber component quotes, custom mouldings, extrusions, and technical drawing reviews. Located in Rashmi Industrial Estate, Vasai East, Palghar.",
  keywords: [
    "Contact Formula Rub Tech",
    "Rubber manufacturer phone number",
    "Vasai rubber factory address",
    "Rubber moulding RFQ",
    "Industrial rubber enquiry Palghar",
    "Rubber components quote India",
  ],
  openGraph: {
    title: "Contact Us & Engineering RFQ | Formula Rub Tech",
    description:
      "Submit your rubber component drawings, sample requirements, and enquiries to Formula Rub Tech in Vasai East, Palghar. Phone: +91 9503220778.",
    url: "https://formularubtech.com/contact-us",
    siteName: "Formula Rub Tech",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://formularubtech.com/contact-us",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="ENGINEERING DESK &amp; QUOTATIONS"
        title="Contact Formula Rub Tech"
        subtitle="Connect with our rubber technologists and toolmakers in Vasai East. Share your 2D/3D component drawings, application criteria, or sample specs for instant technical consultation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        image="/images/factory-about.jpg"
        showQuoteButton={true}
      />
      <ContactPageClient />
    </>
  );
}
