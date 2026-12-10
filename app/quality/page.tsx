import type { Metadata } from "next";
import {
  Action,
  EnquiryBand,
  Label,
  PageHero,
  heading,
  section,
  shell,
} from "../components/ui";

export const metadata: Metadata = {
  title: "Quality & Product Information",
  description:
    "Understand how to verify Apex lubricant grades, specifications, approvals and technical documentation.",
};

export default function QualityPage() {
  return (
    <main>
      <PageHero
        label="Quality / 05"
        title="Clarity at every"
        accent="selection."
        description="Product performance starts with matching the actual product data to the equipment, duty and operating conditions."
        image="/assets/images/industry_automotive_performance_1795415831855.jpg"
      />
      <section
        className={`${shell} ${section} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}
      >
        <div>
          <Label>How to verify</Label>
          <h2 className={`${heading} mt-6`}>
            Specify with <span className="text-primary">confidence.</span>
          </h2>
          <p className="mt-7 text-description leading-8 text-muted">
            Our category pages list available grades and common industry
            specification families. They are a starting point for a technical
            discussion, not a substitute for a current product data sheet.
          </p>
          <div className="mt-8">
            <Action href="/products">Browse product ranges</Action>
          </div>
        </div>
        <div>
          {[
            [
              "01",
              "Equipment requirement",
              "Check the equipment manufacturer's specified viscosity grade, fluid type and performance standard.",
            ],
            [
              "02",
              "Product documentation",
              "Request the current technical data sheet for the exact product and grade under consideration.",
            ],
            [
              "03",
              "Approvals and certification",
              "Ask for documentary evidence of any approval or certification required by your procurement process. No specific certification is represented on this page without supporting documentation.",
            ],
            [
              "04",
              "Supply confirmation",
              "Confirm the available pack size, market availability and any batch documentation directly with the team.",
            ],
          ].map(([number, title, copy]) => (
            <div
              key={number}
              className="grid grid-cols-[2rem_1fr] gap-5 border-t border-line py-6"
            >
              <span className="text-label-small text-primary">{number}</span>
              <div>
                <h3 className="font-heading text-heading-h4">{title}</h3>
                <p className="mt-3 max-w-xl text-description leading-7 text-muted">
                  {copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <EnquiryBand title="Need a product document or specification?" />
    </main>
  );
}
