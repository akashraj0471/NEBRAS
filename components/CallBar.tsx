import { site } from "@/lib/site";

/** Fixed to the bottom of the screen on phones. */
export function CallBar() {
  return (
    <nav className="call-bar" aria-label="Quick contact">
      <a href={site.phoneHref}>Call now</a>
      <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </nav>
  );
}
