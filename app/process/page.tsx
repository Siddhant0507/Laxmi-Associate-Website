import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Our six-stage process: initial consultation, site & document assessment, feasibility study, planning & design, approval documentation and project coordination.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        crumb="Process"
        eyebrow="Our process"
        title="A clear path, stage by stage."
        intro="Six stages take a project from the first conversation through feasibility, design and approvals to completion — with clear outcomes at each step."
        variant="section"
      />

      <section className="py-24 lg:py-32" aria-labelledby="stages-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Six stages"
              title={<span id="stages-title">How a project moves forward with us</span>}
            />
          </Reveal>

          <ol className="relative mt-20">
            <span className="absolute top-0 bottom-0 left-7 w-px bg-gradient-to-b from-gold via-charcoal/15 to-transparent lg:left-1/2" aria-hidden="true" />
            {processSteps.map((step, i) => {
              const right = i % 2 === 1;
              return (
                <li key={step.title} className="relative pb-16 last:pb-0">
                  <span className="absolute top-0 left-7 z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border border-gold/50 bg-white font-serif text-xl text-gold-deep lg:left-1/2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`pl-20 lg:grid lg:grid-cols-2 lg:gap-24 lg:pl-0`}>
                    <Reveal className={right ? "lg:col-start-2" : "lg:text-right"}>
                      <div className={`group border border-charcoal/10 bg-white p-8 transition-all duration-500 hover:border-gold/50 hover:shadow-[0_30px_60px_-30px_rgba(30,29,27,0.3)] ${right ? "" : "lg:ml-auto"} max-w-xl`}>
                        <div className={`flex items-center gap-3 ${right ? "" : "lg:flex-row-reverse"}`}>
                          <Icon name={step.icon} size={22} className="text-gold-deep" />
                          <h3 className="font-serif text-2xl font-medium text-charcoal">{step.title}</h3>
                        </div>
                        <p className="mt-4 text-[15px] leading-relaxed text-stone">{step.text}</p>
                        <ul className={`mt-6 space-y-2 border-t border-charcoal/10 pt-6 text-sm text-charcoal ${right ? "" : "lg:[&>li]:flex-row-reverse"}`}>
                          {step.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2.5">
                              <Icon name="check" size={16} className="mt-0.5 shrink-0 text-gold" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="bg-ivory py-20" aria-label="Engagement note">
        <Container className="grid gap-8 md:grid-cols-3">
          {[
            ["Flexible scope", "Engage us for a single stage — such as a feasibility report — or for the complete journey."],
            ["Clear deliverables", "Each stage ends with defined outputs, so progress is always visible."],
            ["Regular updates", "You are kept informed of approval status, pending documents and next steps."],
          ].map(([title, text]) => (
            <Reveal key={title}>
              <div className="h-full border-t-2 border-gold pt-6">
                <h2 className="font-serif text-2xl font-medium">{title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-stone">{text}</p>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
