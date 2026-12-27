"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { site, whatsappHref } from "@/lib/site";
import { services } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";

/**
 * Enquiry form (UI only — no backend).
 *
 * On submit the enquiry is composed into a pre-filled email (or WhatsApp
 * message) addressed to the firm, using the contact details in lib/site.ts.
 * To receive enquiries directly, connect this form to a form service or an
 * API route later.
 */

type Fields = {
  name: string;
  phone: string;
  email: string;
  location: string;
  authority: string;
  service: string;
  message: string;
};

const empty: Fields = {
  name: "",
  phone: "",
  email: "",
  location: "",
  authority: "",
  service: "",
  message: "",
};

const authorities = [
  "PCMC",
  "PMC",
  "PMRDA",
  "Nagar Parishad / Nagar Panchayat",
  "Other planning authority",
  "Not sure",
];

type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.phone.trim() && !f.email.trim()) {
    e.phone = "Please provide a phone number or an email.";
  }
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    e.email = "Please enter a valid email address.";
  }
  if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 10) {
    e.phone = "Please enter a valid phone number.";
  }
  if (!f.message.trim()) e.message = "Please tell us briefly about your project.";
  return e;
}

function compose(f: Fields) {
  const details: [string, string][] = [
    ["Phone", f.phone],
    ["Email", f.email],
    ["Project location", f.location],
    ["Planning authority", f.authority],
    ["Service required", f.service],
  ];
  return [
    `Enquiry from ${f.name.trim()}`,
    "",
    ...details
      .filter(([, value]) => value.trim())
      .map(([label, value]) => `${label}: ${value.trim()}`),
    "",
    f.message.trim(),
  ].join("\n");
}

export function ContactForm() {
  const uid = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sent" | "unconfigured">("idle");

  const { email: firmEmail, whatsapp: firmWhatsapp } = site.contact;

  const update =
    (key: keyof Fields) =>
    (e: { target: { value: string } }) => {
      setFields((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  const send = (channel: "email" | "whatsapp") => {
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) return;

    const body = compose(fields);
    if (channel === "email" && firmEmail) {
      const subject = `Project enquiry — ${fields.name.trim()}`;
      window.location.href = `mailto:${firmEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
    } else if (channel === "whatsapp" && firmWhatsapp) {
      window.open(whatsappHref(firmWhatsapp, body), "_blank", "noopener,noreferrer");
      setStatus("sent");
    } else {
      setStatus("unconfigured");
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send("email");
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={`${uid}-note`}>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" required error={errors.name} id={`${uid}-name`}>
          <input id={`${uid}-name`} name="name" autoComplete="name" value={fields.name} onChange={update("name")} className={inputClass(errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-error` : undefined} />
        </Field>
        <Field label="Phone" error={errors.phone} id={`${uid}-phone`}>
          <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" value={fields.phone} onChange={update("phone")} className={inputClass(errors.phone)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${uid}-phone-error` : undefined} />
        </Field>
        <Field label="Email" error={errors.email} id={`${uid}-email`}>
          <input id={`${uid}-email`} name="email" type="email" autoComplete="email" value={fields.email} onChange={update("email")} className={inputClass(errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-error` : undefined} />
        </Field>
        <Field label="Project location" id={`${uid}-location`}>
          <input id={`${uid}-location`} name="location" placeholder="Area / village, taluka" value={fields.location} onChange={update("location")} className={inputClass()} />
        </Field>
        <Field label="Planning authority" id={`${uid}-authority`}>
          <select id={`${uid}-authority`} name="authority" value={fields.authority} onChange={update("authority")} className={inputClass()}>
            <option value="">Select (optional)</option>
            {authorities.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </Field>
        <Field label="Service required" id={`${uid}-service`}>
          <select id={`${uid}-service`} name="service" value={fields.service} onChange={update("service")} className={inputClass()}>
            <option value="">Select (optional)</option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Tell us about your project" required error={errors.message} id={`${uid}-message`}>
        <textarea id={`${uid}-message`} name="message" rows={5} value={fields.message} onChange={update("message")} placeholder="Plot size, road width, intended use, current stage of approvals…" className={`${inputClass(errors.message)} resize-y`} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${uid}-message-error` : undefined} />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-charcoal px-8 py-4 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:bg-gold-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal">
          <Icon name="mail" size={17} />
          Send Enquiry by Email
        </button>
        <button type="button" onClick={() => send("whatsapp")} className="inline-flex items-center justify-center gap-2.5 rounded-full border border-charcoal/20 px-8 py-4 text-sm font-medium tracking-wide text-charcoal transition-colors duration-300 hover:border-charcoal hover:bg-charcoal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal">
          <Icon name="whatsapp" size={17} />
          Send via WhatsApp
        </button>
      </div>

      <div aria-live="polite">
        {status === "sent" ? (
          <p className="flex items-start gap-3 border border-gold/40 bg-beige px-5 py-4 text-sm text-charcoal">
            <Icon name="check" size={18} className="mt-0.5 shrink-0 text-gold-deep" />
            Your enquiry has been prepared in your email / WhatsApp app. Please press send there to deliver it.
          </p>
        ) : null}
        {status === "unconfigured" ? (
          <p className="border border-charcoal/15 bg-ivory px-5 py-4 text-sm text-stone">
            Online enquiries will be enabled once the firm’s contact details are published. Please check back soon.
          </p>
        ) : null}
      </div>

      <p id={`${uid}-note`} className="text-xs leading-relaxed text-stone/80">
        Fields marked * are required. Your details are used only to respond to your enquiry.
      </p>
    </form>
  );
}

function inputClass(error?: string) {
  return `w-full border bg-white px-4 py-3.5 text-[15px] text-charcoal placeholder:text-stone/50 transition-colors duration-300 focus:outline-none focus:ring-0 ${
    error ? "border-red-700/60 focus:border-red-700" : "border-charcoal/15 focus:border-charcoal"
  }`;
}

function Field({
  label,
  required,
  error,
  id,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-stone">
        {label}
        {required ? <span className="text-gold-deep"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-800">{error}</p>
      ) : null}
    </div>
  );
}
