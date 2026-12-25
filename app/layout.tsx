import type { Metadata, Viewport } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import { CallBar } from "@/components/CallBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import logo from "@/images/logo.png";
import { companyFaqs } from "@/lib/faqs";
import { businessId } from "@/lib/schema";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import "./globals.css";

const heading = Montserrat({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.shortName} | Repairs and maintenance in Dubai`, template: `%s | ${site.shortName}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_AE" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#04204f" };

const businessData = [
  {
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: site.name,
    alternateName: site.shortName,
    description: companyFaqs[0].a,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    logo: `${site.url}${logo.src}`,
    image: `${site.url}/opengraph-image.jpg`,
    address: { "@type": "PostalAddress", streetAddress: "Building IDS Group, Plot No. 523-0, Al Karama", addressLocality: "Dubai", addressCountry: "AE" },
    areaServed: { "@type": "City", name: "Dubai" },
    contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: site.phone, email: site.email, url: `${site.url}/contact` },
    makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` } })),
  },
  { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.shortName, url: site.url, publisher: { "@id": businessId }, inLanguage: "en" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
        <JsonLd graph={businessData} />
      </body>
    </html>
  );
}
