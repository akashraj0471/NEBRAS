import { site } from "@/lib/site";

export function ContactButtons({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className="actions">
      <a className={`button${onDark ? " button--lamp" : ""}`} href={site.phoneHref}>Call {site.phone}</a>
      <a className={`button button--plain${onDark ? " button--on-dark" : ""}`} href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
    </div>
  );
}
