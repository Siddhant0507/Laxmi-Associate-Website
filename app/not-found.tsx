import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { sectionHref } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ivory py-32">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <Container className="relative text-center">
        <div className="mx-auto max-w-xl [&>p:first-child]:justify-center">
          <Eyebrow>Page not found</Eyebrow>
          <h1 className="mt-6 font-serif text-6xl font-medium text-charcoal sm:text-7xl">404</h1>
          <p className="mt-6 text-lg text-stone">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/">Back to Home</ButtonLink>
            <ButtonLink href={sectionHref("contact")} variant="outline" arrow={false}>Contact Us</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
