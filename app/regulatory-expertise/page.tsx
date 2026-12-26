import type { Metadata } from "next";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { jurisdictionFactors, regimes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Regulatory Expertise",
  description:
    "Working knowledge of Maharashtra UDCPR, PMC and PCMC regulations, PMRDA and regional development plans, and Nagar Parishad / Nagar Panchayat procedures.",
  alternates: { canonical: "/regulatory-expertise" },
};

export default function RegulatoryExpertisePage() {
  return (
    <>
      <PageHero
        crumb="Regulatory Expertise"
        eyebrow="Regulatory expertise"
        title="The right rules, for the right location."
        intro="Development in Maharashtra is governed by a layered set of regulations and plans. Which ones apply — and how — depends on where your project is and which authority has jurisdiction."
        variant="site"
      />

      {/* Jurisdiction principle */}
      <section className="py-24 lg:py-32" aria-labelledby="principle-title">
        <Container className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Why location matters</Eyebrow>
            <h2 id="principle-title" className="mt-5 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-5xl">
              Same plot size. Different jurisdiction. Different outcome.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-stone">
              Two plots of the same size can carry very different development potential and
              approval requirements depending on the planning authority, the sanctioned
              Development or Regional Plan, the road width and the zone. We therefore begin
              every project by establishing the applicable framework, and base all design,
              feasibility and approval work on it.
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {jurisdictionFactors.map((f) => (
                <li key={f.title} className="flex items-center gap-4 border border-charcoal/10 bg-ivory px-5 py-4 text-[15px] text-charcoal">
                  <Icon name={f.icon} size={20} className="shrink-0 text-gold-deep" />
                  {f.title}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Regimes */}
      <section className="bg-ivory py-24 lg:py-32" aria-labelledby="frameworks-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Frameworks we work with"
              title={<span id="frameworks-title">Regulations and planning authorities</span>}
            />
          </Reveal>
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {regimes.map((r) => (
              <Reveal key={r.id}>
                <article
                  id={r.id}
                  className="group relative h-full scroll-mt-28 overflow-hidden border border-charcoal/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(30,29,27,0.35)] sm:p-10"
                >
                  <span className="absolute top-0 left-0 h-full w-0.5 bg-gold/0 transition-colors duration-500 group-hover:bg-gold" aria-hidden="true" />
                  <p className="font-serif text-4xl text-gold-deep">{r.short}</p>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-charcoal">{r.title}</h3>
                  <p className="mt-5 text-[15px] leading-relaxed text-stone">{r.text}</p>
                  <ul className="mt-7 space-y-3 border-t border-charcoal/10 pt-7">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-[15px] text-charcoal">
                        <Icon name="check" size={17} className="mt-0.5 shrink-0 text-gold" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How we apply it */}
      <section className="bg-charcoal py-24 text-white lg:py-32" aria-labelledby="apply-title">
        <Container className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              light
              eyebrow="In practice"
              title={<span id="apply-title">How this shapes your project</span>}
            />
          </Reveal>
          <ol className="space-y-px lg:col-span-7">
            {[
              ["Identify the authority", "Confirm which planning authority and plan governs the site, and any local bodies involved."],
              ["Read the plan", "Verify zoning, reservations, road widths and DP roads that affect the plot."],
              ["Calculate the potential", "Work out permissible FSI, TDR, premium and ancillary FSI under the applicable provisions."],
              ["Map the approvals", "List the permissions, NOCs, fees and stages the project will need."],
            ].map(([title, text], i) => (
              <li key={title}>
                <Reveal>
                  <div className="flex gap-6 border-b border-white/10 py-7">
                    <span className="font-serif text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-serif text-2xl font-medium">{title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-sand/70">{text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Disclaimer */}
      <section className="py-16" aria-label="Note on regulations">
        <Container>
          <div className="flex gap-5 border-l-2 border-gold bg-ivory p-6 sm:p-8">
            <Icon name="shield" size={24} className="shrink-0 text-gold-deep" />
            <p className="text-[15px] leading-relaxed text-stone">
              Regulations, Development Plans, circulars and fee schedules are revised from time
              to time. The information on this page is a general overview. The provisions
              applicable to a specific project are confirmed against the current regulations
              and the concerned authority&apos;s requirements at the time of engagement.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Find out which regulations apply to your plot."
        text="Share the location and basic plot details, and we will identify the governing framework and what it means for your project."
      />
    </>
  );
}
