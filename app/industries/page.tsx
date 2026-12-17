import type { Metadata } from "next";
import { ApplicationAccordion } from "../components/ApplicationAccordion";
import {
  EnquiryBand,
  Label,
  PageHero,
  heading,
  shell,
  section,
} from "../components/ui";
export const metadata: Metadata = {
  title: "Applications",
  description:
    "Explore automotive, commercial vehicle and industrial lubricant applications.",
};
export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        label="Applications / 03"
        title="For every"
        accent="working day."
        description="See where automotive and industrial lubricant families support vehicle and equipment needs."
        image="/assets/images/industry_heavy_industrial_1795415832052.jpg"
      />
      <section className={shell + " " + section}>
        <Label>Industries & applications</Label>
        <h2 className={heading + " mt-5 mb-10 max-w-4xl"}>
          Choose your{" "}
          <span className="text-apex-accent-accessible dark:text-apex-accent">
            application.
          </span>
        </h2>
        <ApplicationAccordion />
      </section>
      <EnquiryBand title="Tell us about the equipment you run." />
    </main>
  );
}
