import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactButtons } from "@/components/ContactButtons";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { guidesFor } from "@/lib/guides";
import { photos } from "@/lib/photos";
import { businessId, faqSchema } from "@/lib/schema";
import { serviceContent } from "@/lib/service-content";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: { absolute: `${serviceContent[service.slug].metaTitle} | ${site.shortName}` },
    description: `${service.list.slice(0, 3).join(", ")} and more in Dubai. Call or WhatsApp ${site.phone}.`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const content = serviceContent[service.slug];
  const guides = guidesFor(service.slug);
  const index = services.indexOf(service);
  const others = [1, 2, 3].map((n) => services[(index + n) % services.length]);
  const path = `/services/${service.slug}`;

  return (
    <article>
      <header className="service-head">
        <div className="wrap service-head__text">
          <Breadcrumbs trail={[{ name: "Services", path: "/services" }, { name: service.short, path }]} />
          <h1>{service.title}</h1>
          <p>{service.line}</p>
          <ContactButtons onDark />
        </div>
        <div className={`service-head__photos${service.photos.length > 1 ? " is-pair" : ""}`}>
          {service.photos.map((name, i) => (
            <div key={name}>
              <Image src={photos[name].src} alt={photos[name].alt} placeholder="blur" fill preload={i === 0} fetchPriority={i === 0 ? "high" : "auto"} sizes="(max-width: 960px) 100vw, 50vw" />
            </div>
          ))}
        </div>
      </header>

      <div className="wrap service-body">
        <div className="service-body__intro">
          <p className="lead">{content.answer}</p>
          {service.intro.map((p) => <p key={p}>{p}</p>)}
          <h2>Signs you need this service</h2>
          <ul className="ticks">{content.signs.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
        <section>
          <h2>{service.listTitle}</h2>
          <ul className="job-list">{service.list.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>

      <section className="reasons">
        <div className="wrap">
          <h2>What makes our service different</h2>
          <ul className="ticks">{service.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      </section>

      <section className="wrap split">
        <h2>Questions about {service.short.toLowerCase()}</h2>
        <FaqList faqs={content.faqs} />
      </section>

      <nav className="wrap related" aria-label="Related pages">
        {guides.length > 0 && (
          <div><h2>Helpful guides</h2><ul>{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link></li>)}</ul></div>
        )}
        <div><h2>Other services</h2><ul>{others.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
      </nav>

      <JsonLd graph={[
        { "@type": "Service", name: service.title, serviceType: service.short, description: content.answer, url: `${site.url}${path}`, provider: { "@id": businessId }, areaServed: { "@type": "City", name: "Dubai" },
          hasOfferCatalog: { "@type": "OfferCatalog", name: service.listTitle, itemListElement: service.list.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) } },
        faqSchema(content.faqs),
      ]} />
    </article>
  );
}
