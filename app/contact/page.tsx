import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "../components/ContactForm";
import { Label, PageHero, heading, shell, section } from "../components/ui";
import { ContactFromQuery } from "./ContactFromQuery";
export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Enquire about Apex Lube automotive and industrial lubricant products and applications.",
};
export default function ContactPage() {
  return (
    <main>
      <PageHero
        label="Contact / 07"
        title="Let's get"
        accent="moving."
        description="Tell us what you need to lubricate and our team can review your enquiry."
        image="/assets/images/3.png"
      />
      <section className={shell + " " + section}>
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <Label>Business enquiries</Label>
            <h2 className={heading + " mt-5"}>
              Start a{" "}
              <span className="text-apex-accent-accessible dark:text-apex-accent">
                conversation.
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-secondary">
              Include the product family, intended use and any technical
              requirements. Ask for current specifications when you need them.
            </p>
            <div className="apex-glass-surface apex-glass-subtle mt-8 rounded-2xl p-6 text-sm leading-7 text-secondary">
              The historical company page lists Hyderabad contact details from
              its original publication. Please use this enquiry form for current
              business contact.
            </div>
          </div>
          <Suspense fallback={<ContactForm />}>
            <ContactFromQuery />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
