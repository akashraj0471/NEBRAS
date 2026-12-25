import { mapHref, site } from "@/lib/site";

/** Links to the map, and keeps "Plot No. 523-0" and "Al Karama" from splitting across lines. */
export function Address() {
  return (
    <a href={mapHref} target="_blank" rel="noopener noreferrer">
      {site.address.split(", ").map((part, i, all) => (
        <span key={part}><span className="nowrap">{part}{i < all.length - 1 && ","}</span>{i < all.length - 1 && " "}</span>
      ))}
    </a>
  );
}
