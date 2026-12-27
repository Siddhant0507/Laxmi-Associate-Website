/**
 * Central site configuration.
 *
 * Contact details are intentionally left empty. Fill them in here and they
 * appear everywhere on the site (header, footer, contact page, contact form).
 * Until a value is provided, the site shows a clear "to be updated" placeholder
 * instead of an invented number, email or address.
 */
export const site = {
  name: "Laxmi Associates & Consultants",
  shortName: "Laxmi Associates",
  tagline: "Architecture, Planning & Approval Consultancy",
  description:
    "Laxmi Associates & Consultants is an architectural and planning consultancy in Maharashtra offering architectural design, building permission and municipal approvals, NOC consultancy, FSI & TDR calculations and project feasibility reports.",

  /** Replace with the firm's real domain before going live. */
  url: "https://www.example.com",

  contact: {
    /** e.g. "+91 98XXXXXXXX" */
    phone: "",
    /** e.g. "info@yourfirm.in" */
    email: "",
    /** WhatsApp number in international format, digits only, e.g. "9198XXXXXXXX" */
    whatsapp: "",
    /** Full office address, one line per array item */
    address: [] as string[],
    /** e.g. "Mon – Sat, 10:00 am – 7:00 pm" */
    hours: "",
    /**
     * Text used to position the Google Map. Replace with the office address
     * (or a Google Maps place name) once available.
     */
    mapQuery: "Pune, Maharashtra, India",
  },
} as const;

/**
 * Primary navigation: the single source of truth for the home page sections.
 *
 * `id` is the HTML id of the matching <section> in app/page.tsx, listed in
 * page order. `route` is the in-depth page for that topic, used to highlight
 * the right item when a visitor is on that page instead of the home page.
 */
export const nav = [
  { id: "home", label: "Home", route: "/" },
  { id: "about", label: "About", route: "/about" },
  { id: "services", label: "Services", route: "/services" },
  { id: "regulatory-expertise", label: "Regulatory Expertise", route: "/regulatory-expertise" },
  { id: "our-work", label: "Our Work", route: "/projects" },
  { id: "process", label: "Process", route: "/process" },
  { id: "contact", label: "Contact", route: "/contact" },
] as const;

export type SectionId = (typeof nav)[number]["id"];

/** Link to a home page section. Works from every page of the site. */
export const sectionHref = (id: SectionId) => `/#${id}` as const;

export const PLACEHOLDER = "To be updated";

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(number: string, text?: string) {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mapEmbedSrc(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function mapLinkHref(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
