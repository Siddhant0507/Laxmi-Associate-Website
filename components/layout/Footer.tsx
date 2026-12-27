import { cacheLife } from "next/cache";
import { nav, sectionHref, site, telHref, whatsappHref, PLACEHOLDER } from "@/lib/site";
import { featuredServiceIds, services } from "@/lib/content";
import { HashLink } from "@/components/ui/HashLink";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  const { phone, email, whatsapp, address } = site.contact;
  const footerServices = services.filter((s) => featuredServiceIds.includes(s.id));

  return (
    <footer className="bg-charcoal text-sand">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-sand/65">
              Architectural design, planning and approval consultancy for projects
              across Maharashtra — guided by the regulations that apply to each site.
            </p>
            <HashLink
              href={sectionHref("contact")}
              className="mt-8 inline-flex items-center gap-2 border-b border-gold/50 pb-1 text-sm text-white transition-colors hover:border-gold hover:text-gold"
            >
              Start a conversation
              <Icon name="arrowRight" size={15} />
            </HashLink>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Explore</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.id}>
                  <HashLink href={sectionHref(item.id)} className="text-sand/70 transition-colors hover:text-white">
                    {item.label}
                  </HashLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Services</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {footerServices.map((s) => (
                <li key={s.id}>
                  <HashLink
                    href={`/services#${s.id}`}
                    className="text-sand/70 transition-colors hover:text-white"
                  >
                    {s.title}
                  </HashLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Contact</h2>
            <ul className="mt-6 space-y-4 text-sm text-sand/70">
              <li className="flex gap-3">
                <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-gold" />
                {phone ? (
                  <a href={telHref(phone)} className="hover:text-white">{phone}</a>
                ) : (
                  <span>Phone: {PLACEHOLDER}</span>
                )}
              </li>
              <li className="flex gap-3">
                <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-gold" />
                {email ? (
                  <a href={`mailto:${email}`} className="break-all hover:text-white">{email}</a>
                ) : (
                  <span>Email: {PLACEHOLDER}</span>
                )}
              </li>
              <li className="flex gap-3">
                <Icon name="whatsapp" size={18} className="mt-0.5 shrink-0 text-gold" />
                {whatsapp ? (
                  <a href={whatsappHref(whatsapp)} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Chat on WhatsApp
                  </a>
                ) : (
                  <span>WhatsApp: {PLACEHOLDER}</span>
                )}
              </li>
              <li className="flex gap-3">
                <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  {address.length ? address.map((line) => <span key={line} className="block">{line}</span>) : `Office address: ${PLACEHOLDER}`}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-xs leading-relaxed text-sand/50">
          <p className="max-w-4xl">
            Information on this website is general in nature. Applicable regulations,
            procedures and fees depend on the location and jurisdiction of each project
            and are confirmed on a case-by-case basis.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} {site.name}. All rights reserved.</p>
            <p>{site.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
