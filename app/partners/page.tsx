import type { Metadata } from "next";
import { ContactForm } from "../components/ContactForm";
import { Label, PageHero, heading, section, shell } from "../components/ui";

export const metadata: Metadata = {
  title: "Distribution & Business Partnerships",
  description:
    "Discuss dealership, distribution, fleet and bulk lubricant supply with Apex Lubricants.",
};

export default function PartnersPage() {
  return (
    <main>
      <PageHero
        label="Business / 06"
        title="Let's move"
        accent="together."
        description="Start a conversation about distribution, dealership, fleet or bulk supply requirements."
        image="/assets/images/industry_marine_heavy_duty_1795415832876.jpg"
      />
      <section
        className={`${shell} ${section} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}
      >
        <div>
          <Label>Business enquiries</Label>
          <h2 className={`${heading} mt-6`}>
            Tell us about your <span className="text-primary">market.</span>
          </h2>
          <p className="mt-7 text-sm leading-8 text-muted">
            The portfolio covers automotive and industrial product families. If
            you are a distributor, dealer, fleet operator or bulk buyer, share
            your location, relevant categories, expected volumes and any
            technical requirements.
          </p>
          <div className="mt-10 border-t border-line pt-6 text-sm leading-7 text-muted">
            The team can discuss product fit, commercial terms and availability
            after reviewing your enquiry.
          </div>
        </div>
        <ContactForm selected="Distribution / partnership" />
      </section>
    </main>
  );
}
