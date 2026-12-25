"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/** Fills in a WhatsApp message or email for the visitor to send, so no server or API key is needed. */
export function ContactForm() {
  const [opened, setOpened] = useState<"WhatsApp" | "email" | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const body = `${get("message")}\n\nArea: ${get("area")}\nName: ${get("name")}\nPhone: ${get("phone")}`;
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;

    if (button?.value === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${get("service")}`)}&body=${encodeURIComponent(body)}`;
      setOpened("email");
    } else {
      window.open(`${site.whatsappHref}?text=${encodeURIComponent(`${get("service")}\n${body}`)}`, "_blank", "noopener");
      setOpened("WhatsApp");
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form__pair">
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
      </div>
      <div className="form__pair">
        <label>
          What do you need help with?
          <select name="service" defaultValue="General maintenance">
            <option>General maintenance</option>
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>
        </label>
        <label>Area or community<input name="area" autoComplete="address-level2" required /></label>
      </div>
      <label>What’s the problem?<textarea name="message" rows={5} required /></label>
      <div className="actions">
        <button className="button" type="submit" value="whatsapp">Write it in WhatsApp</button>
        <button className="button button--plain" type="submit" value="email">Write it as an email</button>
      </div>
      <p className="form__note" role="status">
        {opened
          ? `Your message is ready in ${opened === "email" ? "your email app" : "WhatsApp"}. Press send there to reach us. If nothing opened, call ${site.phone}.`
          : "Your message opens ready to send, so you can add photos before it goes."}
      </p>
    </form>
  );
}
