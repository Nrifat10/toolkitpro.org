"use client";

import { SITE_DOMAIN, SITE_NAME } from "@/lib/site";
import { FormEvent } from "react";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-blue-600 focus:bg-white focus:ring-3 focus:ring-blue-600/10 min-h-[42px]";

const labelClass = "text-xs font-semibold text-stone-700";

export function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const subject = String(fd.get("subject") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    if (!email || !message) return;

    const bodyLines = [
      message,
      "",
      "—",
      name ? `Name: ${name}` : null,
      `Email: ${email}`,
    ].filter(Boolean) as string[];
    const body = bodyLines.join("\n");

    const mailto = `mailto:hello@${SITE_DOMAIN}?subject=${encodeURIComponent(
      subject || `${SITE_NAME} contact`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email <span className="text-blue-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          className={inputClass}
          placeholder="Tool suggestion, bug report, or question"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message <span className="text-blue-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className={`${inputClass} min-h-[130px] resize-y`}
          placeholder="Tell us how we can help…"
        />
      </div>
      <button
        type="submit"
        className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 sm:w-auto"
      >
        Send message
      </button>
    </form>
  );
}