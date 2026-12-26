import Link from "next/link";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { ArchVisual, type ArchVariant } from "@/components/ui/ArchVisual";

/** Header block for inner pages: breadcrumb, title, intro and a drawing. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
  variant = "plan",
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  crumb: string;
  variant?: ArchVariant;
}) {
  return (
    <section className="relative overflow-hidden border-b border-charcoal/8 bg-ivory">
      <div className="blueprint-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <Container className="relative grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="mb-10 text-xs tracking-wide text-stone">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-charcoal">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-charcoal">{crumb}</li>
            </ol>
          </nav>
          <div className="animate-fade-up">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] font-medium tracking-tight text-balance text-charcoal sm:text-6xl">
              {title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-stone">
              {intro}
            </p>
          </div>
        </div>
        <div className="hidden lg:col-span-5 lg:block">
          <div className="animate-fade-in relative">
            <div className="absolute -top-4 -left-4 h-full w-full border border-gold/40" aria-hidden="true" />
            <ArchVisual variant={variant} tone="dark" className="relative aspect-[4/3] shadow-2xl shadow-charcoal/20" />
          </div>
        </div>
      </Container>
    </section>
  );
}
