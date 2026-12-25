import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap not-found">
      <h1>This page doesn’t exist</h1>
      <p>The link may be old or mistyped. You can find every service on the services page.</p>
      <Link className="button" href="/services">See all services</Link>
    </section>
  );
}
