import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/services", "/guides", "/faq", "/about", "/contact", ...services.map((s) => `/services/${s.slug}`)].map((path) => ({ url: `${site.url}${path}` })),
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}`, lastModified: g.published })),
  ];
}
