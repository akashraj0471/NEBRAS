import type { Faq } from "./service-content";
import { site } from "./site";

/** About the company. Keep every answer to what the company itself has stated. */
export const companyFaqs: Faq[] = [
  { q: "What does Nebras Al Fajer do?", a: "Nebras Al Fajer Technical Services LLC repairs, maintains and renovates properties in Dubai. Its ten services are electrical, air conditioning, plumbing, painting, plastering, tiling, carpentry and wood flooring, wallpaper, electromechanical equipment, and engraving and ornamentation." },
  { q: "Where is Nebras Al Fajer based?", a: `The company is based at ${site.address}. If your property is outside Dubai, call or message us with the location and we will tell you whether we can take the job.` },
  { q: "What types of property do you work on?", a: "We work on homes, offices, shops, commercial properties, warehouses and facilities. Jobs range from a single repair to regular maintenance and renovation support." },
  { q: "Do you help with emergencies?", a: `Yes, emergency assistance is part of what we offer. Call ${site.phone} rather than writing, so we can talk through the problem straight away.` },
  { q: "How much does a repair cost?", a: "It depends on the fault, the parts, the size of the job and access to the area. Send photos and a short description on WhatsApp or by email, and we will tell you what we need to know to price it." },
  { q: "Can one company handle several repairs at once?", a: "Yes. Because we cover ten trades, one visit can deal with related problems, such as a leak, the damaged plaster around it and the repainting afterwards." },
  { q: "Do you offer regular maintenance as well as one-time repairs?", a: "Yes. You can ask for a one-time repair, preventive maintenance, or regular property maintenance for a home, office or facility." },
  { q: "What should I include in my first message?", a: "Tell us the area, the type of property, what is wrong and when it started. Add two or three photos, including one from further back. That usually answers our first questions." },
];
