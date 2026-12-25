import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getGuide, guides } from "@/lib/guides";
import { photos } from "@/lib/photos";
import { businessId } from "@/lib/schema";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return { title: { absolute: guide.title }, description: guide.description, alternates: { canonical: `/guides/${guide.slug}` } };
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const photo = photos[guide.photo];
  const path = `/guides/${guide.slug}`;

  return (
    <article className="wrap guide">
      <header className="page-head">
        <Breadcrumbs trail={[{ name: "Guides", path: "/guides" }, { name: guide.title, path }]} />
        <h1>{guide.title}</h1>
        <p className="guide__date">
          By {site.shortName}, <time dateTime={guide.published}>{new Date(guide.published).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}</time>
        </p>
      </header>
      <div className="guide__grid">
        <div className="guide__text">
          <p className="guide__answer">{guide.answer}</p>
          <Image src={photo.src} alt={photo.alt} placeholder="blur" preload sizes="(max-width: 960px) 100vw, 760px" />
          {guide.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.text?.map((t) => <p key={t}>{t}</p>)}
              {s.steps && <ol className="guide__steps">{s.steps.map((t) => <li key={t}>{t}</li>)}</ol>}
              {s.points && <ul className="ticks">{s.points.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
          <p className="guide__note">This guide gives general information and doesn’t replace an inspection. If you think there is a risk of fire, electric shock or collapse, leave the area and call the emergency services.</p>
        </div>
        <aside>
          <h2>Need someone to look at it?</h2>
          <ul>{guide.services.map((slug) => { const s = getService(slug)!; return <li key={slug}><Link href={`/services/${slug}`}>{s.title}</Link></li>; })}</ul>
          <a className="button" href={site.phoneHref}>Call {site.phone}</a>
        </aside>
      </div>
      <JsonLd graph={[{
        "@type": "Article", headline: guide.title, description: guide.description, abstract: guide.answer, datePublished: guide.published, dateModified: guide.published,
        image: `${site.url}${photo.src.src}`, mainEntityOfPage: `${site.url}${path}`, author: { "@id": businessId }, publisher: { "@id": businessId }, inLanguage: "en",
      }]} />
    </article>
  );
}
