import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Address } from "@/components/Address";
import { ContactButtons } from "@/components/ContactButtons";
import { FaqList } from "@/components/FaqList";
import { ServiceSkyline } from "@/components/ServiceSkyline";
import { companyFaqs } from "@/lib/faqs";
import { guides } from "@/lib/guides";
import { photos, type PhotoName } from "@/lib/photos";
import { getService } from "@/lib/services";
import { site, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Property maintenance and repair in Dubai | Nebras Al Fajer" },
  alternates: { canonical: "/" },
};

const problemGroups: { heading: string; items: [slug: string, photo: PhotoName][] }[] = [
  { heading: "Something has stopped working", items: [["air-conditioning", "acOutdoorUnit"], ["electrical", "electricalTools"], ["plumbing", "tapRepair"], ["electromechanical", "multimeter"]] },
  { heading: "Something is worn or damaged", items: [["plastering", "plastering"], ["tiling", "stoneTiling"], ["carpentry-flooring", "woodFlooring"]] },
  { heading: "The space needs a new look", items: [["painting", "wallFinishing"], ["wallpaper", "ceilingWork"], ["engraving-ornamentation", "woodworkBench"]] },
];

const clients: [name: string, text: string, photo: PhotoName][] = [
  ["Homes", "Villas and apartments, from one faulty socket to repainting before a move.", "toolbox"],
  ["Offices and shops", "Repairs and upkeep planned to keep disruption to your business low.", "acCeilingUnit"],
  ["Warehouses and facilities", "Ventilation, pumps, motors and control panels, along with the building itself.", "controlPanel"],
];

const homeFaqs = [0, 2, 4, 3].map((i) => companyFaqs[i]);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__text">
          <h1>Reliable maintenance. Stronger tomorrow.</h1>
          <div>
            <p>Property repair, maintenance and renovation in Dubai. Ten trades, one team to call.</p>
            <ContactButtons />
          </div>
        </div>
        <ServiceSkyline />
      </section>

      <section className="wrap intro">
        <p className="intro__answer">
          Nebras Al Fajer Technical Services LLC is a property maintenance company based in Al Karama, Dubai. We repair, maintain and renovate homes, offices, commercial properties, warehouses and facilities.
        </p>
        <dl>
          <div><dt>Work we take on</dt><dd>One-time repairs, emergency assistance, preventive maintenance and renovation support</dd></div>
          <div><dt>Office</dt><dd><Address /></dd></div>
          <div><dt>Phone and WhatsApp</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
        </dl>
      </section>

      <section className="problems">
        <div className="wrap">
          <h2>What needs fixing?</h2>
          <div className="problems__groups">
            {problemGroups.map(({ heading, items }) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <ul className={`photo-row photo-row--${items.length}`}>
                  {items.map(([slug, photo]) => {
                    const s = getService(slug)!;
                    return <li key={slug}><Link href={`/services/${slug}`}><Image src={photos[photo].src} alt="" placeholder="blur" sizes="(max-width: 960px) 50vw, 420px" /><strong>{s.problem}</strong><span>{s.short}</span></Link></li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap clients">
        <h2>Who we work for</h2>
        <ul className="photo-row photo-row--3">
          {clients.map(([name, text, photo]) => (
            <li key={name}>
              <Image src={photos[photo].src} alt={photos[photo].alt} placeholder="blur" sizes="(max-width: 960px) 100vw, 420px" />
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="city">
        <Image src={photos.dubaiSkyline.src} alt={photos.dubaiSkyline.alt} fill placeholder="blur" sizes="100vw" />
      </div>
      <section className="approach approach--on-city">
        <div className="wrap">
          <h2>How a job runs</h2>
          <ol>{steps.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="wrap home-guides">
        <h2>Try this before you call</h2>
        <ul className="home-guides__grid">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`}>
                <Image src={photos[g.photo].src} alt="" placeholder="blur" sizes="(max-width: 600px) 100vw, 620px" />
                <strong>{g.title}</strong>
                <span>{g.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap split">
        <div><h2>Common questions</h2><p><Link href="/faq">Read all questions and answers</Link></p><Image className="split__photo" src={photos.technician.src} alt={photos.technician.alt} placeholder="blur" sizes="(max-width: 960px) 100vw, 400px" /></div>
        <FaqList faqs={homeFaqs} />
      </section>
    </>
  );
}
