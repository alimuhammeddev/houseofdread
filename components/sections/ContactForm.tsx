"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, ChevronDown, Send } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type Labels = Dictionary["form"];
type FieldName = "name" | "email" | "service" | "date" | "message";
type Errors = Partial<Record<FieldName, string>>;

const MAX_MESSAGE = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function today() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function validateField(name: FieldName, value: string, t: Labels): string | undefined {
  const v = value.trim();
  switch (name) {
    case "name":
      return v.length < 2 ? t.errors.nameRequired : undefined;
    case "email":
      if (!v) return t.errors.emailRequired;
      return EMAIL_RE.test(v) ? undefined : t.errors.emailInvalid;
    case "service":
      return v ? undefined : t.errors.serviceRequired;
    case "date":
      return v && v < today() ? t.errors.datePast : undefined;
    case "message":
      return v.length > MAX_MESSAGE ? t.errors.messageLong : undefined;
  }
}

export function ContactForm({ t, email }: { t: Labels; email: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [sent, setSent] = useState(false);
  const [count, setCount] = useState(0);

  // Client-only details: today's date as the minimum, and a service preselected via ?service=
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = today();
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted && serviceRef.current && wanted in t.serviceOptions) serviceRef.current.value = wanted;
  }, [t.serviceOptions, sent]);

  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = e.target.name as FieldName;
    // Don't nag about empty required fields until the visitor has typed or tried to submit.
    if (!e.target.value && !errors[name]) return;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, e.target.value, t) }));
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = e.target.name as FieldName;
    if (name === "message") setCount(e.target.value.length);
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, e.target.value, t) }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values = Object.fromEntries(
      (["name", "email", "service", "date", "message"] as FieldName[]).map((k) => [k, String(data.get(k) ?? "")]),
    ) as Record<FieldName, string>;

    const next: Errors = {};
    (Object.keys(values) as FieldName[]).forEach((k) => {
      const err = validateField(k, values[k], t);
      if (err) next[k] = err;
    });
    setErrors(next);

    const firstInvalid = (Object.keys(next) as FieldName[])[0];
    if (firstInvalid) {
      setShowSummary(true);
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setShowSummary(false);

    const serviceLabel = t.serviceOptions[values.service as keyof Labels["serviceOptions"]] ?? values.service;
    const m = t.mail;
    const body = [
      `${m.name}: ${values.name.trim()}`,
      `${m.email}: ${values.email.trim()}`,
      `${m.service}: ${serviceLabel}`,
      `${m.date}: ${values.date || m.notSpecified}`,
      "",
      `${m.message}:`,
      values.message.trim() || m.notSpecified,
    ].join("\n");
    const subject = `${m.subject} — ${serviceLabel}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const reset = () => {
    formRef.current?.reset();
    setErrors({});
    setCount(0);
    setSent(false);
  };

  const label = "block text-[0.68rem] font-semibold tracking-[0.22em] text-plum-700 uppercase";
  const errorText = (name: FieldName) =>
    errors[name] && (
      <motion.p
        id={`${name}-error`}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 flex items-center gap-1.5 text-sm text-rose-700"
      >
        <AlertCircle className="size-3.5 shrink-0" strokeWidth={1.8} aria-hidden />
        {errors[name]}
      </motion.p>
    );
  const a11y = (name: FieldName, hint?: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": [errors[name] ? `${name}-error` : "", hint ?? ""].filter(Boolean).join(" ") || undefined,
  });
  const requiredMark = (
    <span className="ml-1 text-lavender-500" aria-hidden>
      *
    </span>
  );

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5 }}
          role="status"
          className="flex min-h-[28rem] flex-col items-center justify-center text-center"
        >
          <span className="flex size-20 items-center justify-center rounded-full bg-lavender-100 text-lavender-600">
            <CheckCircle2 className="size-9" strokeWidth={1.2} aria-hidden />
          </span>
          <h3 className="mt-8 text-4xl">{t.success.title}</h3>
          <p className="mt-4 max-w-sm leading-relaxed text-plum-600">
            {t.success.text}{" "}
            <a href={`mailto:${email}`} className="font-medium text-plum-900 underline decoration-lavender-400 underline-offset-4">
              {email}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 text-[0.72rem] font-semibold tracking-[0.16em] text-plum-900 uppercase"
          >
            <span className="link-underline pb-1">{t.success.again}</span>
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="grid gap-8 sm:grid-cols-2"
        >
          <AnimatePresence>
            {showSummary && Object.values(errors).some(Boolean) && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800 sm:col-span-2"
              >
                <AlertCircle className="size-4 shrink-0" strokeWidth={1.8} aria-hidden />
                {t.errors.summary}
              </motion.p>
            )}
          </AnimatePresence>

          <div>
            <label htmlFor="name" className={label}>
              {t.name}
              {requiredMark}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder={t.namePlaceholder}
              onBlur={onBlur}
              onChange={onChange}
              className="field"
              {...a11y("name")}
            />
            {errorText("name")}
          </div>

          <div>
            <label htmlFor="email" className={label}>
              {t.email}
              {requiredMark}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              placeholder={t.emailPlaceholder}
              onBlur={onBlur}
              onChange={onChange}
              className="field"
              {...a11y("email")}
            />
            {errorText("email")}
          </div>

          <div>
            <label htmlFor="service" className={label}>
              {t.service}
              {requiredMark}
            </label>
            <div className="relative">
              <select
                id="service"
                name="service"
                ref={serviceRef}
                required
                defaultValue=""
                onBlur={onBlur}
                onChange={onChange}
                className="field cursor-pointer appearance-none pr-8"
                {...a11y("service")}
              >
                <option value="" disabled>
                  {t.servicePlaceholder}
                </option>
                {Object.entries(t.serviceOptions).map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-plum-500"
                strokeWidth={1.6}
                aria-hidden
              />
            </div>
            {errorText("service")}
          </div>

          <div>
            <label htmlFor="date" className={label}>
              {t.date} <span className="font-normal tracking-normal text-plum-500 normal-case">({t.optional})</span>
            </label>
            <input
              id="date"
              name="date"
              type="date"
              ref={dateRef}
              onBlur={onBlur}
              onChange={onChange}
              className="field"
              {...a11y("date", "date-hint")}
            />
            {errorText("date") || (
              <p id="date-hint" className="mt-2 text-xs text-plum-500">
                {t.dateHint}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor="message" className={label}>
                {t.message} <span className="font-normal tracking-normal text-plum-500 normal-case">({t.optional})</span>
              </label>
              <span className={`text-xs tabular-nums ${count > MAX_MESSAGE ? "text-rose-700" : "text-plum-500"}`} aria-hidden>
                {count}/{MAX_MESSAGE}
              </span>
            </div>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder={t.messagePlaceholder}
              onBlur={onBlur}
              onChange={onChange}
              className="field resize-none"
              {...a11y("message")}
            />
            {errorText("message")}
          </div>

          <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-relaxed text-plum-500">{t.note}</p>
            <button
              type="submit"
              className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full shadow-none bg-plum-900 px-8 py-4 text-[0.8rem] font-semibold tracking-[0.14em] text-ivory uppercase transition-transform duration-300 active:scale-[0.98]"
            >
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-lavender-600 transition-transform duration-700 ease-lux group-hover:translate-x-0"
              />
              <span className="relative">{t.submit}</span>
              <Send
                className="relative size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
                aria-hidden
              />
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
