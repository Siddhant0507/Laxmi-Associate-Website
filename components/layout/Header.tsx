"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { nav, sectionHref, site, type SectionId } from "@/lib/site";
import { useScrollSpy } from "@/lib/hooks/useScrollSpy";
import { HashLink } from "@/components/ui/HashLink";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

const sectionIds = nav.map((item) => item.id);

/** Tailwind `xl`: the width at which the full navigation replaces the menu. */
const DESKTOP_QUERY = "(min-width: 80rem)";

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const spy = useScrollSpy(sectionIds, onHome);
  // On the in-depth pages, highlight the topic the page belongs to.
  const activeId: SectionId | undefined = onHome
    ? spy.active
    : nav.find((item) => item.route !== "/" && pathname.startsWith(item.route))?.id;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    // The menu does not exist at desktop widths: never leave the page locked.
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      document.body.style.overflow = "";
    };
  }, [open]);

  /** Highlights the clicked section and closes the mobile menu. */
  const goTo = (id: SectionId) => (e: MouseEvent) => {
    // Leave "open in new tab / window" clicks alone.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    spy.select(id);
    setOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-charcoal/8 bg-white/90 shadow-[0_8px_30px_-20px_rgba(30,29,27,0.35)] backdrop-blur-xl"
            : "border-b border-transparent bg-ivory/80 backdrop-blur-md"
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <HashLink href={sectionHref("home")} className="shrink-0" onClick={goTo("home")} aria-label={`${site.name} — Home`}>
            <Logo />
          </HashLink>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active = item.id === activeId;
                return (
                  <li key={item.id}>
                    <HashLink
                      href={sectionHref(item.id)}
                      onClick={goTo(item.id)}
                      aria-current={active ? "location" : undefined}
                      className={`relative rounded-full whitespace-nowrap px-3.5 py-2 text-[13px] tracking-wide transition-colors duration-300 ${
                        active ? "text-charcoal" : "text-stone hover:text-charcoal"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                        aria-hidden="true"
                      />
                    </HashLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <HashLink
              href={sectionHref("contact")}
              onClick={goTo("contact")}
              className="hidden rounded-full bg-charcoal px-6 py-3 text-[13px] font-medium tracking-wide text-white transition-colors duration-300 hover:bg-gold-deep sm:inline-flex"
            >
              Book a Consultation
            </HashLink>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:bg-charcoal hover:text-white xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>

      </header>

      {/*
        Mobile navigation. Kept outside <header>: its backdrop-filter would make
        it the containing block of this fixed panel and collapse the panel.
      */}
      <div
        id="mobile-nav"
        className={`fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-white transition-all duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <ul className="divide-y divide-charcoal/8 border-y border-charcoal/8">
            {nav.map((item, i) => {
              const active = item.id === activeId;
              return (
                <li
                  key={item.id}
                  className={`transition-all duration-500 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
                >
                  <HashLink
                    href={sectionHref(item.id)}
                    onClick={goTo(item.id)}
                    aria-current={active ? "location" : undefined}
                    className="flex items-center justify-between py-5 font-serif text-2xl text-charcoal"
                  >
                    <span className={active ? "text-gold-deep" : ""}>{item.label}</span>
                    <Icon name="arrowUpRight" size={18} className="text-stone" />
                  </HashLink>
                </li>
              );
            })}
          </ul>
          <HashLink
            href={sectionHref("contact")}
            onClick={goTo("contact")}
            className="mt-8 flex w-full items-center justify-center rounded-full bg-charcoal px-6 py-4 text-sm font-medium tracking-wide text-white"
          >
            Book a Consultation
          </HashLink>
        </nav>
      </div>
    </>
  );
}
