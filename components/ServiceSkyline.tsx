import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { photos, type PhotoName } from "@/lib/photos";
import { getService } from "@/lib/services";

// slug, height as a share of the tallest tower, horizontal focus of the photo, order it lights up
const towers: [string, number, number, number][] = [
  ["air-conditioning", 80, 52, 0],
  ["electrical", 66, 60, 7],
  ["plumbing", 90, 50, 5],
  ["painting", 70, 22, 4],
  ["tiling", 78, 68, 1],
  ["carpentry-flooring", 100, 62, 2],
  ["electromechanical", 84, 35, 8],
  ["plastering", 70, 74, 3],
  ["wallpaper", 82, 82, 9],
  ["engraving-ornamentation", 64, 66, 6],
];

// The main AC photo is used further down the home page, so the tower shows a different one
const towerPhoto: Record<string, PhotoName> = { "air-conditioning": "acFilter" };

/** A skyline of ten towers with the logo's slanted roofs. Each one opens a service. */
export function ServiceSkyline() {
  return (
    <nav className="towers" aria-label="Browse services">
      <ul>
        {towers.map(([slug, height, focus, order]) => {
          const service = getService(slug)!;
          return (
            <li key={slug} style={{ "--h": height / 100, "--order": order } as CSSProperties}>
              <Link href={`/services/${slug}`}>
                <Image src={photos[towerPhoto[slug] ?? service.photos[0]].src} alt="" fill sizes={`(max-width: 960px) ${Math.round(height * 5)}px, ${Math.round(height * 7.5)}px`} loading="eager" style={{ objectPosition: `${focus}% 50%` }} />
                <span>{service.short}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
