import {
  ButtonLink,
  Container,
  Eyebrow,
  SectionHeading,
  TextLink,
} from "@/components/ui/primitives";
import { ArchVisual } from "@/components/ui/ArchVisual";
import { HashLink } from "@/components/ui/HashLink";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContactPanels } from "@/components/sections/ContactPanels";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { sectionHref } from "@/lib/site";
import {
  featuredServiceIds,
  processSteps,
  regimes,
  services,
  strengths,
} from "@/lib/content";

export default function HomePage() {
  const featured = featuredServiceIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s) => s !== undefined);

  return (
    <>
      <Hero />

      {/* Introduction */}
      <section id="about" className="py-24 lg:py-32" aria-labelledby="intro-title">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <ArchVisual variant="section" tone="light" className="aspect-[4/3] lg:aspect-[4/5]" />
              <div className="absolute -right-6 -bottom-6 hidden w-56 bg-charcoal p-6 text-white shadow-2xl sm:block">
                <p className="font-serif text-3xl leading-none text-gold">Design</p>
                <p className="mt-1 font-serif text-3xl leading-none">+ Approvals</p>
                <p className="mt-4 text-xs leading-relaxed text-sand/70">
                  Architecture and statutory process handled as one coordinated service.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:pt-10">
            <Eyebrow>About the firm</Eyebrow>
            <h2 id="intro-title" className="mt-5 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-5xl">
              An architectural consultancy that understands what the regulations allow.
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-stone">
              <p>
                Laxmi Associates &amp; Consultants brings together architectural design,
                town planning insight and approval consultancy. We help landowners,
                developers and institutions understand a site&apos;s true potential and take
                it through the statutory process with clarity.
              </p>
              <p>
                From reading the Development Plan and calculating FSI and TDR, to preparing
                building permission proposals and coordinating NOCs, our work is grounded
                in the regulations applicable to each project&apos;s location.
              </p>
            </div>
            <div className="mt-10 grid gap-6 border-t border-charcoal/10 pt-10 sm:grid-cols-3">
              {[
                ["Plan", "Design shaped by site and regulations"],
                ["Approve", "Permissions, NOCs and statutory process"],
                ["Assess", "Feasibility, FSI, cost and profitability"],
              ].map(([title, text]) => (
                <div key={title}>
                  <p className="font-serif text-2xl text-charcoal">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <TextLink href="/about">More about our approach</TextLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="bg-ivory py-24 lg:py-32" aria-labelledby="services-title">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="What we do"
                title={<span id="services-title">Services across design, approvals and feasibility</span>}
                intro="A focused set of services covering the full journey of a building project — from first assessment to Occupancy Certificate."
              />
            </Reveal>
            <Reveal>
              <ButtonLink href="/services" variant="outline">All services</ButtonLink>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((service, i) => (
              <Reveal key={service.id}>
                <ServiceCard service={service} index={i} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Regulatory strip */}
      <section id="regulatory-expertise" className="relative overflow-hidden bg-charcoal py-24 text-white lg:py-32" aria-labelledby="reg-title">
        <div className="blueprint-grid-dark absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                light
                eyebrow="Regulatory expertise"
                title={<span id="reg-title">The rules depend on where your project is.</span>}
                intro="Permissible FSI, TDR, premium FSI, NOCs and fees vary by jurisdiction. We work across the frameworks that govern development in Maharashtra."
              />
              <div className="mt-10">
                <ButtonLink href="/regulatory-expertise" variant="light">Explore our expertise</ButtonLink>
              </div>
            </Reveal>
            <div className="grid gap-px self-start bg-white/10 sm:grid-cols-2 lg:col-span-7">
              {regimes.map((r) => (
                <Reveal key={r.id} className="h-full">
                  <div className="group h-full bg-charcoal p-8 transition-colors duration-500 hover:bg-graphite">
                    <p className="font-serif text-3xl text-gold">{r.short}</p>
                    <p className="mt-4 text-sm font-medium tracking-wide text-white">{r.title}</p>
                    <p className="mt-3 text-sm leading-relaxed text-sand/65">
                      {r.points.slice(0, 2).join(" · ")}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Why choose us */}
      <section className="py-24 lg:py-32" aria-labelledby="why-title">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Why choose us"
              title={<span id="why-title">A considered, regulation-led way of working</span>}
              intro="What clients can expect when they work with us."
            />
          </Reveal>
          <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((s) => (
              <Reveal key={s.title}>
                <div className="group">
                  <span className="flex h-14 w-14 items-center justify-center border border-gold/40 text-gold-deep transition-all duration-500 group-hover:bg-gold group-hover:text-white">
                    <Icon name={s.icon} size={24} />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-medium text-charcoal">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-stone">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Our work */}
      <section id="our-work" className="border-t border-charcoal/8 bg-ivory py-24 lg:py-32" aria-labelledby="work-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our work"
              title={<span id="work-title">Drawings, designs and planning work.</span>}
              intro="A selection of architectural drawings, building designs and planning and development work."
            />
          </Reveal>
          <div className="mt-16">
            <ProjectGallery />
          </div>
        </Container>
      </section>

      {/* Process preview */}
      <section id="process" className="border-t border-charcoal/8 bg-beige/60 py-24 lg:py-32" aria-labelledby="process-title">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Our process"
                title={<span id="process-title">Six clear stages, from first meeting to completion</span>}
              />
            </Reveal>
            <Reveal>
              <TextLink href="/process">See the full process</TextLink>
            </Reveal>
          </div>
          <ol className="mt-16 grid gap-px bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <li key={step.title} className="bg-ivory">
                <Reveal className="h-full">
                  <div className="group h-full p-8 transition-colors duration-500 hover:bg-white">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-5xl text-sand transition-colors duration-500 group-hover:text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Icon name={step.icon} size={24} className="text-stone" />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-medium">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand />

      {/* Contact */}
      <section id="contact" className="py-24 lg:py-32" aria-labelledby="contact-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Contact us"
              title={<span id="contact-title">Let’s talk about your project.</span>}
              intro="Share a few details about your plot and what you have in mind. We will get back to you to discuss the applicable regulations, approvals and next steps."
            />
          </Reveal>
          <div className="mt-16">
            <ContactPanels />
          </div>
          <Reveal className="mt-24">
            <MapEmbed className="aspect-[4/3] sm:aspect-[21/9]" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ivory" aria-labelledby="hero-title">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <Container className="relative grid items-center gap-16 pt-16 pb-24 lg:grid-cols-12 lg:pt-24 lg:pb-32">
        <div className="lg:col-span-6">
          <div className="animate-fade-up">
            <Eyebrow>Architecture · Planning · Approvals</Eyebrow>
          </div>
          <h1
            id="hero-title"
            className="animate-fade-up mt-8 font-serif text-[2.9rem] leading-[1.02] font-medium tracking-tight text-balance text-charcoal sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "100ms" }}
          >
            Designing what your site{" "}
            <em className="font-normal text-gold-deep italic">truly allows.</em>
          </h1>
          <p
            className="animate-fade-up mt-8 max-w-xl text-lg leading-relaxed text-pretty text-stone"
            style={{ animationDelay: "200ms" }}
          >
            Laxmi Associates &amp; Consultants offers architectural design, building
            permission and approval consultancy, and feasibility analysis for projects
            across Maharashtra — each one guided by the regulations that apply to its
            location.
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "300ms" }}
          >
            <ButtonLink href={sectionHref("contact")}>Book a Consultation</ButtonLink>
            <ButtonLink href={sectionHref("services")} variant="outline" arrow={false}>
              Explore Services
            </ButtonLink>
          </div>
          <dl
            className="animate-fade-up mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-charcoal/10 pt-8"
            style={{ animationDelay: "400ms" }}
          >
            {[
              ["UDCPR", "State framework"],
              ["PMC · PCMC", "Corporations"],
              ["PMRDA · NP", "Regional & local"],
            ].map(([title, text]) => (
              <div key={title}>
                <dt className="font-serif text-xl text-charcoal sm:text-2xl">{title}</dt>
                <dd className="mt-1 text-xs tracking-wide text-stone">{text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <div className="animate-fade-in relative" style={{ animationDelay: "200ms" }}>
            <div className="absolute -top-5 -right-5 h-full w-full border border-gold/50" aria-hidden="true" />
            <ArchVisual
              variant="facade"
              tone="dark"
              priority
              className="relative aspect-[5/4] shadow-[0_40px_80px_-30px_rgba(30,29,27,0.55)]"
            />
            <div className="absolute -bottom-10 -left-4 w-[62%] bg-white p-5 shadow-[0_30px_60px_-25px_rgba(30,29,27,0.4)] sm:-left-10 sm:p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-gold-deep">
                Feasibility at a glance
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal">
                {["Permissible FSI & BUA", "TDR · Premium · Ancillary FSI", "Cost, fees & profitability"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Icon name="check" size={15} className="shrink-0 text-gold" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
      <HashLink
        href={sectionHref("about")}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-stone transition-colors hover:text-charcoal lg:flex"
      >
        Scroll
        <span className="h-8 w-px bg-charcoal/30" aria-hidden="true" />
      </HashLink>
    </section>
  );
}
