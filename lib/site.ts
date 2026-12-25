const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Nebras Al Fajer Technical Services LLC",
  shortName: "Nebras Al Fajer",
  // Vercel supplies the production address, and switches to the custom domain once it is connected.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  phone: "+971 54 181 0808",
  phoneHref: "tel:+971541810808",
  whatsappHref: "https://wa.me/971541810808",
  email: "admin@nebrasalfajer.ae",
  address: "Building IDS Group, Plot No. 523-0, Al Karama, Dubai",
  description:
    "Property repair, maintenance and renovation in Dubai: AC, electrical, plumbing, painting, plastering, tiling, carpentry and more. Call or WhatsApp +971 54 181 0808.",
};

export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

export const steps = [
  { title: "We listen", text: "We take the time to understand your concerns, requirements, priorities, and expectations." },
  { title: "We recommend", text: "We identify the appropriate solution based on your property’s actual needs rather than offering unnecessary work." },
  { title: "We deliver", text: "Our team focuses on professional workmanship, attention to detail, safety, and timely completion." },
  { title: "We build trust", text: "We believe every completed job is an opportunity to build a long-term relationship with our client." },
];
