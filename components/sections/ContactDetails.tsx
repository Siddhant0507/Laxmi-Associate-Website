import { site, telHref, whatsappHref, PLACEHOLDER } from "@/lib/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/primitives";
import type { ReactNode } from "react";

export function ContactDetails() {
  const { phone, email, whatsapp, address, hours } = site.contact;

  const items: { icon: IconName; label: string; value: ReactNode }[] = [
    {
      icon: "phone",
      label: "Phone",
      value: phone ? (
        <a href={telHref(phone)} className="hover:text-gold-deep">{phone}</a>
      ) : (
        <Placeholder>{PLACEHOLDER}</Placeholder>
      ),
    },
    {
      icon: "mail",
      label: "Email",
      value: email ? (
        <a href={`mailto:${email}`} className="break-all hover:text-gold-deep">{email}</a>
      ) : (
        <Placeholder>{PLACEHOLDER}</Placeholder>
      ),
    },
    {
      icon: "whatsapp",
      label: "WhatsApp",
      value: whatsapp ? (
        <a href={whatsappHref(whatsapp)} target="_blank" rel="noopener noreferrer" className="hover:text-gold-deep">
          Chat with us on WhatsApp
        </a>
      ) : (
        <Placeholder>{PLACEHOLDER}</Placeholder>
      ),
    },
    {
      icon: "pin",
      label: "Office address",
      value: address.length ? (
        <address className="not-italic">
          {address.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </address>
      ) : (
        <Placeholder>{PLACEHOLDER}</Placeholder>
      ),
    },
    {
      icon: "clock",
      label: "Office hours",
      value: hours || <Placeholder>{PLACEHOLDER}</Placeholder>,
    },
  ];

  return (
    <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
      {items.map((item) => (
        <li key={item.label} className="flex gap-5 py-6">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-beige text-gold-deep">
            <Icon name={item.icon} size={20} />
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone">{item.label}</p>
            <div className="mt-1.5 text-[15px] leading-relaxed text-charcoal">{item.value}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
