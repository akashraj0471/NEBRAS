import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { companyFaqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/schema";
import { serviceContent } from "@/lib/service-content";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Questions about property maintenance in Dubai",
  description: "Answers about our services, areas and pricing, plus common questions on AC, electrical, plumbing, painting, tiling and other repairs in Dubai.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <header className="wrap page-head">
        <Breadcrumbs trail={[{ name: "Questions", path: "/faq" }]} />
        <h1>Questions and answers</h1>
        <p>About working with us, and about the problems we are asked to fix.</p>
      </header>
      <section className="wrap split split--tight"><h2>Working with us</h2><FaqList faqs={companyFaqs} /></section>
      {services.map((s) => (
        <section className="wrap split split--tight" key={s.slug}>
          <h2><Link href={`/services/${s.slug}`}>{s.short}</Link></h2>
          <FaqList faqs={serviceContent[s.slug].faqs} openFirst={false} />
        </section>
      ))}
      {/* Service questions are marked up once, on their own service pages */}
      <JsonLd graph={[faqSchema(companyFaqs)]} />
    </>
  );
}
