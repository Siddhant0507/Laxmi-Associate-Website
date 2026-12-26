import Link from "next/link";
import type { Service } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";

export function ServiceCard({ service, index }: { service: Service; index?: number }) {
  return (
    <Link
      href={`/services#${service.id}`}
      className="group relative flex h-full flex-col border border-charcoal/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_30px_60px_-30px_rgba(30,29,27,0.35)]"
    >
      <span className="absolute top-0 left-0 h-0.5 w-0 bg-gold transition-all duration-500 group-hover:w-full" aria-hidden="true" />
      <div className="flex items-start justify-between">
        <span className="flex h-14 w-14 items-center justify-center bg-beige text-charcoal transition-colors duration-500 group-hover:bg-charcoal group-hover:text-gold">
          <Icon name={service.icon} size={26} />
        </span>
        {index !== undefined ? (
          <span className="font-serif text-sm text-stone/60">{String(index + 1).padStart(2, "0")}</span>
        ) : null}
      </div>
      <h3 className="mt-8 font-serif text-2xl leading-snug font-medium text-charcoal">{service.title}</h3>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-stone">{service.summary}</p>
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-charcoal transition-colors group-hover:text-gold-deep">
        Learn more
        <Icon name="arrowRight" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
