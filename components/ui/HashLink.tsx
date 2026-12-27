"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * next/link that also works when its #section is already in the URL.
 *
 * Next.js treats a click on the current URL as "nothing changed" and does not
 * scroll, so a visitor who clicked Contact, scrolled away and clicked Contact
 * again would stay where they are. That one case is handled here; everything
 * else (history, smooth scrolling, other pages) is left to next/link.
 */
export function HashLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const { hash, pathname } = e.currentTarget;
    if (!hash || hash !== window.location.hash || pathname !== window.location.pathname) return;

    const section = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!section) return;
    e.preventDefault();
    section.scrollIntoView(); // smoothness and header offset come from globals.css
  };

  return <Link {...props} onClick={handleClick} />;
}
