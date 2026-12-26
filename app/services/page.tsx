import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { serviceGroups, services, type ServiceGroup } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Architectural planning and design, building permission and municipal approvals, NOC consultancy, FSI & TDR calculations, feasibility reports, cost estimation and profitability analysis.",
  alternates: { canonical: "/services" },
};

const groupOrder: ServiceGroup[] = ["design", "approvals", "feasibility"];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our services"
        title="From first assessment to Occupancy Certificate."
        intro="Design, statutory approvals and feasibility analysis, offered individually or as one coordinated engagement."
        variant="site"
      />

      {/* Index */}
      <section className="border-b border-charcoal/8 bg-white py-14" aria-label="Service index">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            {groupOrder.map((g) => (
              <div key={g}>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-deep">
                  {serviceGroups[g].title}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {services
                    .filter((s) => s.group === g)
                    .map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="group inline-flex items-start gap-2 text-sm text-stone transition-colors hover:text-charcoal"
                        >
                          <Icon name="arrowRight" size={14} className="mt-0.5 shrink-0 text-gold transition-transform group-hover:translate-x-0.5" />
                          {s.title}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {groupOrder.map((g, gi) => (
        <section
          key={g}
          className={`py-24 lg:py-28 ${gi % 2 === 1 ? "bg-ivory" : "bg-white"}`}
          aria-labelledby={`group-${g}`}
        >
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow={`0${gi + 1} — Service group`}
                title={<span id={`group-${g}`}>{serviceGroups[g].title}</span>}
                intro={serviceGroups[g].intro}
              />
            </Reveal>
            <div className="mt-14 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {services
                .filter((s) => s.group === g)
                .map((s) => (
                  <article
                    key={s.id}
                    id={s.id}
                    className="group grid scroll-mt-28 gap-8 py-12 transition-colors lg:grid-cols-12 lg:gap-12"
                  >
                    <Reveal className="lg:col-span-5">
                      <div className="flex items-start gap-5">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-charcoal text-gold transition-transform duration-500 group-hover:-translate-y-1">
                          <Icon name={s.icon} size={26} />
                        </span>
                        <h3 className="font-serif text-3xl leading-tight font-medium text-charcoal">
                          {s.title}
                        </h3>
                      </div>
                    </Reveal>
                    <Reveal className="lg:col-span-7">
                      <p className="text-lg leading-relaxed text-stone">{s.summary}</p>
                      <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                        {s.points.map((p) => (
                          <li key={p} className="flex items-start gap-3 text-[15px] text-charcoal">
                            <Icon name="check" size={17} className="mt-0.5 shrink-0 text-gold-deep" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </article>
                ))}
            </div>
          </Container>
        </section>
      ))}

      <CtaBand
        title="Not sure which services your project needs?"
        text="Tell us about your plot and your plans. We will recommend the right scope — whether that is a feasibility report, a full approval engagement or design services."
      />
    </>
  );
}
