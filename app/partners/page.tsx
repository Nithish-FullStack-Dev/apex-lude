import type { Metadata } from "next";
import { ContactForm } from "../components/ContactForm";
import { Label, PageHero, heading, shell, section } from "../components/ui";
export const metadata: Metadata = {
  title: "Business Enquiries",
  description:
    "Discuss lubricant distribution, fleet or commercial product requirements.",
};
export default function PartnersPage() {
  return (
    <main>
      <PageHero
        label="Business enquiries / 06"
        title="Let's move"
        accent="together."
        description="Talk to the team about product, distribution, fleet or commercial lubricant needs."
        image="/assets/images/industry_marine_heavy_duty_1795415832876.jpg"
      />
      <section className={shell + " " + section}>
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <Label>Start a conversation</Label>
            <h2 className={heading + " mt-5"}>
              Tell us about your{" "}
              <span className="text-apex-accent-accessible dark:text-apex-accent">
                market.
              </span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-secondary">
              Share the relevant product categories, intended applications and
              business requirements. The team can discuss available information
              with you.
            </p>
          </div>
          <ContactForm selected="Distribution / partnership" />
        </div>
      </section>
    </main>
  );
}
