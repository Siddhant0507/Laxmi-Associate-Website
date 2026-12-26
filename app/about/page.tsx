import type { Metadata } from "next";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { ArchVisual } from "@/components/ui/ArchVisual";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Laxmi Associates & Consultants — an architectural and planning consultancy in Maharashtra combining design, approval consultancy and feasibility analysis.",
  alternates: { canonical: "/about" },
};

const approach: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Understand the site first",
    text: "Before any design begins, we study land records, the Development Plan, road widths and reservations to understand what the site permits.",
    icon: "search",
  },
  {
    title: "Design within the framework",
    text: "Design ideas are developed hand in hand with the applicable regulations, so the scheme that is presented is one that can be approved.",
    icon: "compass",
  },
  {
    title: "Document with discipline",
    text: "Applications, drawings and annexures are prepared against detailed checklists for each authority and NOC.",
    icon: "clipboard",
  },
  {
    title: "Communicate at every stage",
    text: "Clients receive regular, plain-language updates on where their approval stands and what is needed next.",
    icon: "message",
  },
];

const expertise = [
  "Architectural planning and building design",
  "Building permission and plan approval",
  "Plinth checking and Occupancy Certificate",
  "NOC identification, applications and follow-up",
  "Development Plan and town planning interpretation",
  "FSI, TDR, premium FSI and ancillary FSI analysis",
  "Construction cost and statutory fee estimation",
  "Feasibility and profitability reports",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About us"
        title="Architecture grounded in regulation and clarity."
        intro="Laxmi Associates & Consultants is an architectural and planning consultancy working across Maharashtra, bringing design, approvals and feasibility under one roof."
        variant="facade"
      />

      <section className="py-24 lg:py-32" aria-labelledby="about-firm">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Laxmi Associates &amp; Consultants</Eyebrow>
            <h2 id="about-firm" className="mt-5 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-5xl">
              A consultancy built around how projects really move forward.
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-stone">
              <p>
                Every building project passes through two parallel journeys: the design of
                the building itself, and the statutory process that allows it to be built
                and occupied. We bring both together.
              </p>
              <p>
                Our work spans architectural planning and design, building permission and
                municipal approvals, NOC consultancy, and detailed feasibility studies —
                including FSI and TDR calculations, construction cost estimates and
                profitability analysis.
              </p>
              <p>
                Because development rules differ between municipal corporations, PMRDA,
                Nagar Parishads and other planning authorities, we begin every engagement by
                establishing exactly which regulations apply to the site.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <ArchVisual variant="plan" tone="light" className="aspect-[4/5]" />
              <div className="absolute -bottom-6 -left-6 h-24 w-24 bg-gold/90" aria-hidden="true" />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-charcoal py-24 text-white lg:py-32" aria-labelledby="background-title">
        <Container className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              light
              eyebrow="Consultancy background"
              title={<span id="background-title">Where design meets the statutory process</span>}
            />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-lg leading-relaxed text-sand/80">
              <p>
                Architectural consultancy in Maharashtra calls for more than design skill.
                It requires a working understanding of the Unified Development Control and
                Promotion Regulations, local Development Plans, and the procedures of each
                planning authority.
              </p>
              <p>
                Our consultancy is organised around this reality. We read the Development
                Plan, verify zoning and reservations, calculate permissible built-up area,
                and translate the findings into a design and an approval strategy that suit
                the client&apos;s objectives.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-24 lg:py-32" aria-labelledby="approach-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Professional approach"
              title={<span id="approach-title">How we work</span>}
              intro="Four principles guide every engagement, whatever its size."
            />
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {approach.map((a) => (
              <Reveal key={a.title}>
                <div className="group flex h-full gap-6 border border-charcoal/10 p-8 transition-all duration-500 hover:border-gold/50 hover:bg-ivory">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-beige text-charcoal transition-colors duration-500 group-hover:bg-charcoal group-hover:text-gold">
                    <Icon name={a.icon} size={24} />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium">{a.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-stone">{a.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-24 lg:py-32" aria-labelledby="expertise-title">
        <Container className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Expertise"
              title={<span id="expertise-title">Areas of expertise</span>}
              intro="The disciplines we bring to each project."
            />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {expertise.map((e) => (
                <li key={e} className="flex items-start gap-3 border-b border-charcoal/10 py-5 text-[15px] text-charcoal">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                  {e}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Principal / team placeholder — replace with real details */}
      <section className="py-24" aria-labelledby="team-title">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 border border-dashed border-charcoal/20 p-8 sm:p-12 lg:grid-cols-12">
              <div className="flex aspect-square w-full max-w-[220px] items-center justify-center bg-beige text-stone/60 lg:col-span-3">
                <Icon name="building" size={56} strokeWidth={1} />
              </div>
              <div className="lg:col-span-9">
                <Eyebrow>Principal architect</Eyebrow>
                <h2 id="team-title" className="mt-4 font-serif text-3xl font-medium">Profile to be added</h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-stone">
                  This section is reserved for the principal architect&apos;s profile —
                  name, qualifications, professional registration and a short message.
                  Details will be published once provided.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
