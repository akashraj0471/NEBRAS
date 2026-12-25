import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { guides } from "@/lib/guides";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Home and property maintenance guides for Dubai",
  description: "Plain answers to common property problems in Dubai: AC not cooling, water leaks, tripping breakers, wall cracks and a yearly maintenance checklist.",
  alternates: { canonical: "/guides" },
};

export default function Guides() {
  return (
    <>
      <header className="wrap page-head">
        <Breadcrumbs trail={[{ name: "Guides", path: "/guides" }]} />
        <h1>Property maintenance guides</h1>
        <p>What you can safely check yourself, and when it’s time to call someone.</p>
      </header>
      <ul className="wrap service-list">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="service-list__photo" tabIndex={-1} aria-hidden="true">
              <Image src={photos[g.photo].src} alt="" placeholder="blur" sizes="(max-width: 600px) 100vw, 340px" />
            </Link>
            <div><h2><Link href={`/guides/${g.slug}`}>{g.title}</Link></h2><p>{g.description}</p></div>
          </li>
        ))}
      </ul>
    </>
  );
}
