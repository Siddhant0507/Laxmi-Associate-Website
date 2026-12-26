import { site, mapEmbedSrc, mapLinkHref } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";

/**
 * Google Maps embed. Positioned using site.contact.mapQuery — replace it with
 * the office address in lib/site.ts so the map points to the office.
 */
export function MapEmbed({ className = "" }: { className?: string }) {
  const query = site.contact.mapQuery;
  const hasAddress = site.contact.address.length > 0;

  return (
    <div className={`relative overflow-hidden border border-charcoal/10 bg-beige ${className}`}>
      <iframe
        title={`Map showing the location of ${site.name}`}
        src={mapEmbedSrc(query)}
        className="absolute inset-0 h-full w-full grayscale-[0.6] contrast-[1.05] transition-[filter] duration-700 hover:grayscale-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-charcoal/70 to-transparent p-5">
        <p className="text-xs text-white/85">
          {hasAddress ? "Office location" : "Approximate area — office location to be updated"}
        </p>
        <a
          href={mapLinkHref(query)}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-gold hover:text-white"
        >
          Open in Google Maps
          <Icon name="arrowUpRight" size={13} />
        </a>
      </div>
    </div>
  );
}
