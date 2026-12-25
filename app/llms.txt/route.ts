import { companyFaqs } from "@/lib/faqs";
import { guides } from "@/lib/guides";
import { serviceContent } from "@/lib/service-content";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** A plain-text summary of the site for AI assistants (llmstxt.org). */
export function GET() {
  const text = `# ${site.name}

> ${companyFaqs[0].a}

- Address: ${site.address}
- Phone and WhatsApp: ${site.phone}
- Email: ${site.email}

## Services
${services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}): ${serviceContent[s.slug].answer}`).join("\n")}

## Guides
${guides.map((g) => `- [${g.title}](${site.url}/guides/${g.slug}): ${g.answer}`).join("\n")}

## Company
- [About](${site.url}/about)
- [Questions and answers](${site.url}/faq)
- [Contact](${site.url}/contact)
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
