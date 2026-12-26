import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactDetails } from "@/components/sections/ContactDetails";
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
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Enquiry form</Eyebrow>
            <h2 className="mt-5 mb-10 font-serif text-4xl font-medium tracking-tight">Tell us about your project</h2>
            <ContactForm />
          </Reveal>
          <Reveal className="lg:col-span-5">
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="mt-5 mb-8 font-serif text-4xl font-medium tracking-tight">Contact details</h2>
            <ContactDetails />
          </Reveal>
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
