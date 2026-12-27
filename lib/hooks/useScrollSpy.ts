"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Distance (px) below the sticky header at which a section becomes current. */
const ACTIVATION_OFFSET = 120;

/**
 * Tracks which section the visitor is reading.
 *
 * The current section is the last one whose top edge has passed a line just
 * below the sticky header. This is computed from live positions (at most once
 * per frame) rather than from intersection events, so the answer is the same
 * whichever direction or speed the page is scrolled, and content between two
 * navigation sections keeps the preceding item highlighted.
 *
 * `select(id)` highlights a clicked item at once and holds it while the page
 * scrolls there, so the highlight does not flicker through the sections in
 * between. Arriving, or any manual scroll input, hands control straight back.
 */
export function useScrollSpy<Id extends string>(ids: readonly Id[], enabled: boolean) {
  const [active, setActive] = useState<Id>(ids[0]);
  const target = useRef<Id | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const headerHeight = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      const top = (id: Id) =>
        document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;

      if (target.current) {
        const arrived = Math.abs(top(target.current) - headerHeight) <= 2 || atBottom;
        if (!arrived) return;
        target.current = null;
      }

      const line = headerHeight + ACTIVATION_OFFSET;
      let current = ids[0];
      for (const id of ids) if (top(id) <= line) current = id;
      if (atBottom && window.scrollY > 0) current = ids[ids.length - 1];
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const release = () => {
      target.current = null;
      schedule();
    };

    const passive = { passive: true } as const;
    const releaseEvents = ["wheel", "touchmove", "pointerdown", "keydown", "popstate", "scrollend"] as const;
    window.addEventListener("scroll", schedule, passive);
    window.addEventListener("resize", schedule, passive);
    releaseEvents.forEach((type) => window.addEventListener(type, release, passive));
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      releaseEvents.forEach((type) => window.removeEventListener(type, release));
    };
  }, [ids, enabled]);

  const select = useCallback((id: Id) => {
    target.current = id;
    setActive(id);
  }, []);

  return { active, select };
}
