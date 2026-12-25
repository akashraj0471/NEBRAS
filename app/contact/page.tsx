import type { Metadata } from "next";
import { Address } from "@/components/Address";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { businessId } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us for repairs in Dubai",
  description: `Call or WhatsApp ${site.phone}, or email ${site.email}. Office: ${site.address}.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <header className="wrap page-head">
        <Breadcrumbs trail={[{ name: "Contact", path: "/contact" }]} />
        <h1>Tell us about the job</h1>
        <p>If it’s urgent, call. For everything else, a short message with a few photos helps us most.</p>
      </header>
      <div className="wrap contact">
        <dl>
          <div><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">Message {site.phone}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Office</dt><dd><Address /></dd></div>
        </dl>
        <ContactForm />
      </div>
      <JsonLd graph={[{ "@type": "ContactPage", url: `${site.url}/contact`, mainEntity: { "@id": businessId } }]} />
    </>
  );
}
