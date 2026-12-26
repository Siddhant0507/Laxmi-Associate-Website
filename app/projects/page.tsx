import type { Metadata } from "next";
import { Container } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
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
          <div className="mb-12 flex items-start gap-4 border border-dashed border-gold/50 bg-ivory px-5 py-4 text-sm leading-relaxed text-stone">
            <Icon name="report" size={20} className="mt-0.5 shrink-0 text-gold-deep" />
            <p>
              The visuals below are placeholder drawings. Photographs and drawings of the
              firm&apos;s own projects will replace them as they are added.
            </p>
          </div>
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
