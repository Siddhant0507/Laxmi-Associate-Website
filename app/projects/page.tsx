import type { Metadata } from "next";
import { Container } from "@/components/ui/primitives";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Architectural drawings, building designs and planning & development work by Laxmi Associates & Consultants.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="Our Work"
        eyebrow="Our work"
        title="Drawings, designs and planning work."
        intro="A selection of architectural drawings, building designs and planning and development work."
        variant="skyline"
      />

      <section className="py-20 lg:py-28" aria-label="Project gallery">
        <Container>
          <ProjectGallery />
        </Container>
      </section>

      <CtaBand
        title="Have a project in mind?"
        text="Whether it is a single building or a larger development, we would be glad to discuss your plans."
      />
    </>
  );
}
