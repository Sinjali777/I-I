"use client";

import type { FormEvent } from "react";
import { site } from "@/lib/data";

const field = "mt-2 w-full rounded border border-line bg-white px-3 py-2 transition-colors duration-200 focus:border-ink";

export default function ContactForm() {
  // No backend: opens the visitor's email app with the message filled in.
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form id="contact-form" onSubmit={send} className="space-y-5">
      <label className="block text-sm font-medium">Name<input id="name" name="name" autoComplete="name" required className={field} /></label>
      <label className="block text-sm font-medium">Email<input id="email" name="email" type="email" autoComplete="email" required className={field} /></label>
      <label className="block text-sm font-medium">Message<textarea id="message" name="message" rows={6} required className={field} /></label>
      <button type="submit" className="cursor-pointer rounded bg-ink px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-80">Open in email app</button>
    </form>
  );
}
