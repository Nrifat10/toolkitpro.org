"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Copy, Check, Mail } from "lucide-react";
import { SITE_DOMAIN, SITE_NAME } from "@/lib/site";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-[#E5322D] focus:bg-white focus:ring-2 focus:ring-red-500/15 min-h-[42px]";

const labelClass = "text-xs font-semibold text-stone-700";

export function ContactForm() {
  const [submitted, setSubmitted] = useState<{ mailto: string; summary: string } | null>(null);
  const [copied, setCopied] = useState(false);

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
      subject || `${SITE_NAME} inquiry`,
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted({ mailto, summary: `Subject: ${subject || `${SITE_NAME} inquiry`}\n\n${body}` });
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div className="space-y-3">
            <div>
              <p className="font-display text-base font-bold text-emerald-950">Message prepared!</p>
              <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                Click below to send via your email app, or copy your message and email{" "}
                <strong>hello@{SITE_DOMAIN}</strong> directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={submitted.mailto}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800"
              >
                <Mail className="h-3.5 w-3.5" />
                Open Email App
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(submitted.summary);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  } catch {
                    /* ignore */
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied message" : "Copy message"}
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-stone-600 hover:underline"
              >
                Write another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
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
            Email <span className="text-[#E5322D]">*</span>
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
          Message <span className="text-[#E5322D]">*</span>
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
        className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#E5322D] px-5 py-2.5 text-sm font-bold text-white shadow-subtle transition hover:bg-[#c8231f] focus:outline-none focus:ring-2 focus:ring-[#E5322D] focus:ring-offset-2 sm:w-auto"
      >
        Prepare message
      </button>
    </form>
  );
}