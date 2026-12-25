import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import skyline from "@/images/dubai-skyline.jpg";
import technician from "@/images/technician.jpg";
import { businessId } from "@/lib/schema";
import { site, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: "About our maintenance company in Dubai",
  description: "Nebras Al Fajer Technical Services LLC is a property maintenance company in Al Karama, Dubai. Read about our goal, our mission and how we work.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <header className="wrap page-head">
        <Breadcrumbs trail={[{ name: "About", path: "/about" }]} />
        <h1>Complete solutions from one trusted partner</h1>
        <p>Nebras Al Fajer Technical Services LLC repairs, maintains and renovates homes, offices, commercial properties, warehouses and facilities from its base in Al Karama, Dubai.</p>
      </header>
      <div className="skyline"><Image src={skyline} alt="Downtown Dubai at dawn" placeholder="blur" preload fill sizes="100vw" /></div>
      <section className="wrap about">
        <div className="about__photo"><Image src={technician} alt="Technician in a blue cap working on cooling equipment" placeholder="blur" sizes="(max-width: 960px) 100vw, 520px" /></div>
        <div className="about__text">
          <h2>Maintenance should be simple</h2>
          <p>We believe that maintaining your property should be simple, reliable, and stress-free. We understand that a maintenance issue can happen at any time and can quickly affect your daily routine or business operations.</p>
          <p>Whether it is a plumbing problem, electrical fault, AC issue, water leakage, painting requirement, or general maintenance need, our priority is to understand the problem, provide the right solution, and complete the work with minimum disruption to you.</p>
          <p>We also understand that your time and budget matter. That is why we aim to provide clear communication, dependable scheduling, quality workmanship, and transparent service throughout the process.</p>
          <dl>
            <div><dt>Our goal</dt><dd>Your satisfaction, our achievement.</dd></div>
            <div><dt>Our mission</dt><dd>To deliver reliable, quality and innovative technical solutions with commitment and integrity.</dd></div>
          </dl>
        </div>
      </section>
      <section className="approach approach--last">
        <div className="wrap"><h2>How we work</h2><ol>{steps.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></div>
      </section>
      <JsonLd graph={[{ "@type": "AboutPage", url: `${site.url}/about`, mainEntity: { "@id": businessId } }]} />
    </>
  );
}
