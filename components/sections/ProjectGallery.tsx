"use client";

import { useState } from "react";
import { workCategories, workItems, type WorkCategory } from "@/lib/content";
import { ArchVisual } from "@/components/ui/ArchVisual";
import { Icon } from "@/components/ui/Icon";

type Filter = "all" | WorkCategory;

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All work" },
    ...(Object.keys(workCategories) as WorkCategory[]).map((id) => ({
      id,
      label: workCategories[id],
    })),
  ];
  const items = workItems.filter((w) => filter === "all" || w.category === filter);

  return (
    <div>
      <div className="mb-12 flex items-start gap-4 border border-dashed border-gold/50 bg-ivory px-5 py-4 text-sm leading-relaxed text-stone">
        <Icon name="report" size={20} className="mt-0.5 shrink-0 text-gold-deep" />
        <p>
          The visuals below are placeholder drawings. Photographs and drawings of the
          firm&apos;s own projects will replace them as they are added.
        </p>
      </div>
      <div role="tablist" aria-label="Filter work by category" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={`rounded-full border px-5 py-2.5 text-sm tracking-wide transition-all duration-300 ${
                active
                  ? "border-charcoal bg-charcoal text-white"
                  : "border-charcoal/15 text-stone hover:border-charcoal/50 hover:text-charcoal"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li
            key={`${item.title}-${i}`}
            className={`group animate-fade-up ${i % 3 === 1 ? "lg:translate-y-10" : ""}`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <figure>
              <div className="relative overflow-hidden">
                <ArchVisual
                  variant={item.variant}
                  tone={item.tone}
                  image={item.image}
                  alt={item.image ? item.title : `Placeholder drawing: ${item.title}`}
                  label={item.image ? undefined : "Placeholder"}
                  className="aspect-[4/5] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/10" />
              </div>
              <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-b border-charcoal/10 pb-5">
                <span className="font-serif text-xl text-charcoal">{item.title}</span>
                <span className="shrink-0 text-[11px] uppercase tracking-[0.18em] text-gold-deep">
                  {workCategories[item.category]}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
