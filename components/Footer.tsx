import Link from "next/link";
import { guides } from "@/lib/guides";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { Address } from "./Address";
import { ContactButtons } from "./ContactButtons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__call">
        <h2>Tell us what needs fixing</h2>
        <ContactButtons onDark />
      </div>
      <div className="wrap footer__grid">
        <nav aria-label="All services">
          <h2 className="footer__heading">Services</h2>
          <ul className="footer__services">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.short}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Guides">
          <h2 className="footer__heading">Guides</h2>
          <ul>{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="footer__heading">{site.name}</h2>
          <address>
            <Address />
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </address>
        </div>
      </div>
      <p className="wrap footer__legal">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
