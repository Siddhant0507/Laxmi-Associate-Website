import { ButtonLink, Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { sectionHref } from "@/lib/site";

export function CtaBand({
  title = "Planning a project? Let’s begin with what your site allows.",
  text = "Share your plot details and objectives. We will outline the applicable regulations, the approval route and the next steps.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-ivory py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden bg-charcoal px-8 py-16 sm:px-14 lg:px-20 lg:py-20">
            <div className="blueprint-grid-dark absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-gold/15 to-transparent" aria-hidden="true" />
            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-serif text-4xl leading-tight font-medium text-balance text-white sm:text-5xl">
                  {title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-sand/75 sm:text-lg">{text}</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <ButtonLink href={sectionHref("contact")} variant="light">Book a Consultation</ButtonLink>
                <ButtonLink href={sectionHref("services")} variant="ghost" arrow={false}>View Services</ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
