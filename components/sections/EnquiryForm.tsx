"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, ChevronDown, Copy, MessageSquareText, Phone, Send } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const serviceOptions = {
  "body-piercing": "Body piercing",
  microdermal: "Microdermal implant",
  "jewellery-change": "Jewellery change",
  "small-tattoo": "Small tattoo",
  "tattoo-piercing": "Tattoo & piercing combination",
  "natural-dreads": "Natural dreadlocks",
  "synthetic-dreads": "Synthetic dreadlocks",
  extensions: "Dreadlock extensions",
  maintenance: "Dreadlock maintenance / repair",
  restyling: "Dreadlock restyling",
  advice: "Not sure yet — I'd like advice",
} as const;

type FieldName = "name" | "email" | "phone" | "service" | "date" | "message";
type Errors = Partial<Record<FieldName, string>>;

const MAX_MESSAGE = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{10,}$/;

function today() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function validate(name: FieldName, value: string): string | undefined {
  const v = value.trim();
  switch (name) {
    case "name":
      return v.length < 2 ? "Please tell us your name." : undefined;
    case "phone":
      if (!v) return "Please add a phone number so the studio can reply.";
      return PHONE_RE.test(v) ? undefined : "That phone number doesn't look quite right.";
    case "email":
      return v && !EMAIL_RE.test(v) ? "Please check your email address." : undefined;
    case "service":
      return v ? undefined : "Please choose a service.";
    case "date":
      return v && v < today() ? "Please choose a date from today onwards." : undefined;
    case "message":
      return v.length > MAX_MESSAGE ? `Please keep your message under ${MAX_MESSAGE} characters.` : undefined;
  }
}

function formatDate(iso: string) {
  if (!iso) return "Flexible";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

/**
 * Appointment enquiry. There is no booking system or mail server behind this site, so the form
 * doesn't pretend to submit anywhere: it validates the details, composes a message and lets the
 * visitor send it by WhatsApp or text message (the contact routes the original site offers), or copy it.
 */
export function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [count, setCount] = useState(0);

  // Client-only: today's date as the minimum, and a service preselected via ?service=
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = today();
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted && serviceRef.current && wanted in serviceOptions) serviceRef.current.value = wanted;
  }, [message]);

  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = e.target.name as FieldName;
    if (!e.target.value && !errors[name]) return;
    setErrors((prev) => ({ ...prev, [name]: validate(name, e.target.value) }));
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = e.target.name as FieldName;
    if (name === "message") setCount(e.target.value.length);
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, e.target.value) }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const fields: FieldName[] = ["name", "phone", "email", "service", "date", "message"];
    const values = Object.fromEntries(fields.map((k) => [k, String(data.get(k) ?? "")])) as Record<FieldName, string>;

    const next: Errors = {};
    fields.forEach((k) => {
      const err = validate(k, values[k]);
      if (err) next[k] = err;
    });
    setErrors(next);

    const firstInvalid = fields.find((k) => next[k]);
    if (firstInvalid) {
      setSummary(true);
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setSummary(false);

    const service = serviceOptions[values.service as keyof typeof serviceOptions] ?? values.service;
    const text = [
      `Hello! I'd like to enquire about an appointment at ${site.shortName}.`,
      "",
      `Service: ${service}`,
      `Preferred date: ${formatDate(values.date)}`,
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.email.trim() ? `Email: ${values.email.trim()}` : null,
      values.message.trim() ? `\n${values.message.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
    setMessage(text);
  };

  const copy = async () => {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    formRef.current?.reset();
    setErrors({});
    setCount(0);
    setMessage(null);
  };

  const label = "block font-mono text-[0.64rem] font-medium tracking-[0.22em] text-bone-200/70 uppercase";
  const err = (name: FieldName) =>
    errors[name] && (
      <motion.p id={`${name}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-2 flex items-center gap-1.5 text-sm text-red-300">
        <AlertCircle className="size-3.5 shrink-0" aria-hidden /> {errors[name]}
      </motion.p>
    );
  const aria = (name: FieldName) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <div className="theme-dark rounded-3xl border border-bone-100/10 bg-ink-850 p-6 sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {message ? (
          <motion.div
            key="ready"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="size-10 text-bronze-300" strokeWidth={1.4} aria-hidden />
            <h3 className="mt-6 font-display text-3xl font-semibold text-bone-50">Your enquiry is ready to send</h3>
            <p className="mt-3 leading-relaxed text-bone-200/75">
              This website doesn&rsquo;t take bookings automatically. Choose how you&rsquo;d like to send your message — Dorota
              will reply to confirm availability and your appointment.
            </p>
            <pre className="mt-6 max-h-56 overflow-auto rounded-2xl border border-bone-100/10 bg-ink-950/60 p-5 font-sans text-sm leading-relaxed whitespace-pre-wrap text-bone-100/85">
              {message}
            </pre>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-bronze-300 px-6 py-4 font-mono text-[0.7rem] tracking-[0.16em] text-ink-950 uppercase transition-colors hover:bg-bone-50"
              >
                <WhatsAppIcon className="size-4" /> Send via WhatsApp
              </a>
              <a
                href={`${site.smsHref}?&body=${encodeURIComponent(message)}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-bone-100/25 px-6 py-4 font-mono text-[0.7rem] tracking-[0.16em] text-bone-50 uppercase transition-colors hover:border-bone-50"
              >
                <MessageSquareText className="size-4" strokeWidth={1.6} aria-hidden /> Send as text
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-bone-100/25 px-6 py-4 font-mono text-[0.7rem] tracking-[0.16em] text-bone-50 uppercase transition-colors hover:border-bone-50"
              >
                <Copy className="size-4" strokeWidth={1.6} aria-hidden /> {copied ? "Copied!" : "Copy message"}
              </button>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-bone-100/25 px-6 py-4 font-mono text-[0.7rem] tracking-[0.16em] text-bone-50 uppercase transition-colors hover:border-bone-50"
              >
                <Phone className="size-4" strokeWidth={1.6} aria-hidden /> Call instead
              </a>
            </div>
            <button type="button" onClick={reset} className="link-line mt-8 pb-0.5 text-sm text-bone-200/70 hover:text-bone-50">
              Start a new enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
            aria-labelledby="enquiry-title"
          >
            <h3 id="enquiry-title" className="font-display text-3xl font-semibold text-bone-50">
              Appointment enquiry
            </h3>
            <p className="mt-2 text-sm text-bone-200/65">Fields marked * are required.</p>

            <AnimatePresence>
              {summary && Object.values(errors).some(Boolean) && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                  className="mt-6 flex items-center gap-2 rounded-xl border border-red-300/30 px-4 py-3 text-sm text-red-200"
                >
                  <AlertCircle className="size-4 shrink-0" aria-hidden /> Please check the highlighted fields.
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>Name *</label>
                <input id="name" name="name" type="text" autoComplete="name" required className="field" onBlur={onBlur} onChange={onChange} {...aria("name")} />
                {err("name")}
              </div>
              <div>
                <label htmlFor="phone" className={label}>Phone number *</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" required className="field" onBlur={onBlur} onChange={onChange} {...aria("phone")} />
                {err("phone")}
              </div>
              <div>
                <label htmlFor="email" className={label}>Email</label>
                <input id="email" name="email" type="email" autoComplete="email" className="field" onBlur={onBlur} onChange={onChange} {...aria("email")} />
                {err("email")}
              </div>
              <div>
                <label htmlFor="date" className={label}>Preferred date</label>
                <input ref={dateRef} id="date" name="date" type="date" className="field" onBlur={onBlur} onChange={onChange} {...aria("date")} />
                {err("date")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="service" className={label}>Service *</label>
                <div className="relative">
                  <select
                    ref={serviceRef}
                    id="service"
                    name="service"
                    required
                    defaultValue=""
                    className="field cursor-pointer appearance-none pr-8"
                    onBlur={onBlur}
                    onChange={onChange}
                    {...aria("service")}
                  >
                    <option value="" disabled>
                      Choose a service…
                    </option>
                    <optgroup label="House of Needles">
                      {(["body-piercing", "microdermal", "jewellery-change", "small-tattoo", "tattoo-piercing"] as const).map((k) => (
                        <option key={k} value={k}>{serviceOptions[k]}</option>
                      ))}
                    </optgroup>
                    <optgroup label="House of Dreads">
                      {(["natural-dreads", "synthetic-dreads", "extensions", "maintenance", "restyling"] as const).map((k) => (
                        <option key={k} value={k}>{serviceOptions[k]}</option>
                      ))}
                    </optgroup>
                    <option value="advice">{serviceOptions.advice}</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-bone-200/60" aria-hidden />
                </div>
                {err("service")}
              </div>
              <div className="sm:col-span-2">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="message" className={label}>Message</label>
                  <span className={`text-xs ${count > MAX_MESSAGE ? "text-red-300" : "text-ash-400"}`} aria-live="polite">
                    {count}/{MAX_MESSAGE}
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us which piercing, design or dreadlock style you have in mind…"
                  className="field resize-y"
                  onBlur={onBlur}
                  onChange={onChange}
                  {...aria("message")}
                />
                {err("message")}
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-bronze-300 px-8 py-4 font-mono text-[0.72rem] tracking-[0.18em] text-ink-950 uppercase transition-transform active:scale-[0.97]"
              >
                <span aria-hidden className="absolute inset-0 translate-x-[-101%] rounded-full bg-bone-50 transition-transform duration-500 ease-lux group-hover:translate-x-0" />
                <span className="relative">Prepare my enquiry</span>
                <Send className="relative size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5" strokeWidth={1.6} aria-hidden />
              </button>
              <p className="max-w-xs text-xs leading-relaxed text-ash-400">
                Nothing is sent until you choose WhatsApp, text or a call on the next step.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
