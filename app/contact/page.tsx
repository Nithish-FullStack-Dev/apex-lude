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

      <section className={`${shell} ${section}`}>
        <div className="grid w-full grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div className="w-full min-w-0">
            <Label>Direct contact</Label>

            <h2 className="mt-7 font-heading text-heading-h2-compact font-semibold leading-tight tracking-tight">
              Start a conversation.
            </h2>

            <div className="mt-8 flex flex-col items-start gap-4">
              <a
                href={`mailto:${APEX_CONTACT.email}`}
                className="break-all text-description text-primary transition-colors duration-300 hover:underline"
              >
                {APEX_CONTACT.email}
              </a>

              <a
                href={`tel:${APEX_CONTACT.phone}`}
                className="text-description text-primary transition-colors duration-300 hover:underline"
              >
                {APEX_CONTACT.phone}
              </a>

              <a
                href={`https://wa.me/${APEX_CONTACT.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-description text-primary transition-colors duration-300 hover:underline"
              >
                WhatsApp {APEX_CONTACT.whatsapp}
              </a>
            </div>

            <div className="mt-10 flex max-w-xl flex-col gap-8">
              <div>
                <h3 className="mb-3 font-heading text-description font-semibold">
                  Dubai Office
                </h3>

                <p className="text-description leading-relaxed text-muted">
                  {APEX_CONTACT.dubaiOffice}
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-heading text-description font-semibold">
                  Ajman Factory
                </h3>

                <p className="text-description leading-relaxed text-muted">
                  {APEX_CONTACT.ajmanFactory}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full min-w-0 self-start [&>*]:w-full [&>*]:max-w-none">
            <Suspense fallback={<ContactForm />}>
              <ContactFromQuery />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
