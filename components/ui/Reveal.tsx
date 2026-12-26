import type { ReactNode } from "react";

/**
 * Fades and lifts its children in as they scroll into view.
 *
 * Pure CSS (scroll-driven animations, see `.reveal` in globals.css): no
 * JavaScript is needed, so content is never hidden while scripts load.
 * Browsers without scroll-driven animation support simply show the content,
 * and the effect is disabled for users who prefer reduced motion.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
