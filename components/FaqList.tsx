import type { Faq } from "@/lib/service-content";

export function FaqList({ faqs, openFirst = true }: { faqs: Faq[]; openFirst?: boolean }) {
  return (
    <div className="faqs">
      {faqs.map(({ q, a }, i) => (
        <details key={q} open={openFirst && i === 0}>
          <summary><h3>{q}</h3></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
