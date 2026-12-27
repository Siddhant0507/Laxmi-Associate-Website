import { Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import { ContactDetails } from "./ContactDetails";

/** Enquiry form beside the contact details (home page and /contact). */
export function ContactPanels() {
  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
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
    </div>
  );
}
