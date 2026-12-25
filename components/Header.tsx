"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/images/logo.png";
import { site } from "@/lib/site";
import { serviceGroups } from "@/lib/service-groups";

const pages = [
  ["/guides", "Guides"],
  ["/faq", "Questions"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const close = () => setOpen(false);
  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      header.current?.querySelector<HTMLButtonElement>("button")?.focus();
    };
    const onOutside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap site-header__row">
        <Link href="/" className="site-header__logo" onClick={close}>
          <Image src={logo} alt={`${site.name}, home`} sizes="220px" loading="eager" />
        </Link>
        <nav className="site-header__nav" aria-label="Main">
          {/* One button and one panel: it reads "Services" on wide screens and "Menu" on small ones */}
          <button type="button" aria-expanded={open} aria-controls="menu" data-current={current("/services")} onClick={() => setOpen(!open)}>
            <span className="only-wide">Services</span>
            <span className="only-small">{open ? "Close" : "Menu"}</span>
          </button>
          <div id="menu" className="menu" hidden={!open}>
            <div className="wrap menu__grid">
              {serviceGroups.map(({ heading, items }) => (
                <div key={heading}>
                  <p className="menu__heading">{heading}</p>
                  <ul>
                    {items.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} aria-current={current(`/services/${s.slug}`)} onClick={close}>
                          <strong>{s.short}</strong>
                          <span className="only-wide">{s.blurb}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="menu__pages">
                <Link href="/services" aria-current={path === "/services" ? "page" : undefined} onClick={close}>See all services</Link>
                {pages.map(([href, label]) => (
                  <Link key={href} href={href} className="only-small" aria-current={current(href)} onClick={close}>{label}</Link>
                ))}
              </div>
            </div>
          </div>
          {pages.map(([href, label]) => (
            <Link key={href} href={href} className="only-wide" aria-current={current(href)} onClick={close}>{label}</Link>
          ))}
        </nav>
        <a className="button site-header__call" href={site.phoneHref}>Call {site.phone}</a>
      </div>
    </header>
  );
}
