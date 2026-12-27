import type { Metadata } from "next";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ContactPanels } from "@/components/sections/ContactPanels";
import { MapEmbed } from "@/components/sections/MapEmbed";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Laxmi Associates & Consultants to discuss architectural design, building permission, NOCs or a feasibility report for your project.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact us"
        title="Let’s talk about your project."
        intro="Share a few details about your plot and what you have in mind. We will get back to you to discuss the applicable regulations, approvals and next steps."
        variant="plan"
      />

      <section className="py-24 lg:py-28" aria-label="Contact">
        <Container>
          <ContactPanels />
        </Container>
      </section>

      <section className="pb-24" aria-label="Location map">
        <Container>
          <Reveal>
            <MapEmbed className="aspect-[4/3] sm:aspect-[21/9]" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
