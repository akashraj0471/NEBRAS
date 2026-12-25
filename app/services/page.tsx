import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { photos } from "@/lib/photos";
import { serviceContent } from "@/lib/service-content";
import { serviceGroups } from "@/lib/service-groups";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Maintenance and repair services in Dubai",
  description: "Ten property services in Dubai from one team: AC, electrical, plumbing, painting, plastering, tiling, carpentry, wallpaper, electromechanical and engraving.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <header className="wrap page-head">
        <Breadcrumbs trail={[{ name: "Services", path: "/services" }]} />
        <h1>Maintenance and repair services in Dubai</h1>
        <p>Nebras Al Fajer covers ten trades, so one team can deal with a leak, the plaster it damaged and the repainting afterwards.</p>
      </header>
      {serviceGroups.map(({ heading, items }) => (
        <section className="wrap service-group" key={heading}>
          <h2>{heading}</h2>
          <ul className="service-list">
            {items.map(({ slug }) => {
              const s = getService(slug)!;
              return (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="service-list__photo" tabIndex={-1} aria-hidden="true">
                    <Image src={photos[s.photos[0]].src} alt="" placeholder="blur" sizes="(max-width: 600px) 100vw, 340px" />
                  </Link>
                  <div>
                    <h3><Link href={`/services/${slug}`}>{s.title}</Link></h3>
                    <p>{serviceContent[slug].answer}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <JsonLd graph={[{ "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${site.url}/services/${s.slug}` })) }]} />
    </>
  );
}
