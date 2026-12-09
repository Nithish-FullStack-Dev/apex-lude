import type { Metadata } from "next";
import { Suspense } from "react";
import { APEX_CONTACT } from "../data/apexData";
import { ContactForm } from "../components/ContactForm";
import { Label, PageHero, section, shell } from "../components/ui";
import { ContactFromQuery } from "./ContactFromQuery";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Apex Lubricants about products, technical requirements, distribution and bulk supply.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        label="Contact / 08"
        title="Let's get"
        accent="moving."
        description="Tell us about your application, product grade or business requirement. Your email application will prepare a message to our team."
      />
      <section
        className={`${shell} ${section} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}
      >
        <div>
          <Label>Direct contact</Label>
          <h2 className="mt-7 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Start a conversation.
          </h2>
          <a
            href={`mailto:${APEX_CONTACT.email}`}
            className="mt-8 block text-sm text-primary hover:underline"
          >
            {APEX_CONTACT.email}
          </a>
          <a
            href={`tel:${APEX_CONTACT.phone}`}
            className="mt-4 block text-sm text-primary hover:underline"
          >
            {APEX_CONTACT.phone}
          </a>
          <a
            href={`https://wa.me/${APEX_CONTACT.whatsapp.replace(/\D/g, "")}`}
            className="mt-4 block text-sm text-primary hover:underline"
          >
            WhatsApp {APEX_CONTACT.whatsapp}
          </a>
          <p className="mt-10 max-w-md text-xs leading-6 text-muted">
            Dubai office: {APEX_CONTACT.dubaiOffice}
          </p>
          <p className="mt-5 max-w-md text-xs leading-6 text-muted">
            Ajman factory: {APEX_CONTACT.ajmanFactory}
          </p>
        </div>
        <Suspense fallback={<ContactForm />}>
          <ContactFromQuery />
        </Suspense>
      </section>
    </main>
  );
}
