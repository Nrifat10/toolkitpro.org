"use client";

import { SITE_DOMAIN, SITE_NAME } from "@/lib/site";
import { FormEvent } from "react";

// --- FIX: Changed placeholder:text-slate-400 to placeholder:text-slate-500 ---
const inputClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none ring-violet-500/20 transition placeholder:text-slate-500 focus:border-violet-300 focus:ring-2 min-h-[44px]";

const labelClass = "text-sm font-medium text-slate-800";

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
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" className={inputClass} placeholder="Your name" />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="contact-email" className={labelClass}>
            Email <span className="font-normal text-violet-600">*</span>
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
          placeholder="What is this about?"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message <span className="font-normal text-violet-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className={`${inputClass} min-h-[140px] resize-y`}
          placeholder="Tell us how we can help…"
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-full min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:from-sky-600 hover:to-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 sm:w-auto"
      >
        Send message
      </button>
    </form>
  );
}