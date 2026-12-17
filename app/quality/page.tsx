import type { Metadata } from "next";
import {
  Action,
  EnquiryBand,
  Label,
  PageHero,
  heading,
  shell,
  section,
} from "../components/ui";
export const metadata: Metadata = {
  title: "Product Information",
  description:
    "How to request and verify current lubricant specifications for your application.",
};
export default function QualityPage() {
  const steps = [
    [
      "01",
      "Define the equipment",
      "Identify the equipment maker's required fluid type and operating conditions.",
    ],
    [
      "02",
      "Choose a product family",
      "Use the portfolio and application pages to narrow the relevant range.",
    ],
    [
      "03",
      "Request current data",
      "Ask for the exact product's current technical sheet, available grades and packaging.",
    ],
    [
      "04",
      "Confirm suitability",
      "Review the current data against the equipment requirement before use.",
    ],
  ];
  return (
    <main>
      <PageHero
        label="Product information / 05"
        title="Select with"
        accent="confidence."
        description="Good product selection begins with current technical information and a clear application brief."
        image="/assets/images/industry_automotive_performance_1795415831855.jpg"
      />
      <section className={shell + " " + section}>
        <Label>Product selection</Label>
        <h2 className={heading + " mt-5"}>
          A clear path to{" "}
          <span className="text-apex-accent-accessible dark:text-apex-accent">
            the right range.
          </span>
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {steps.map(([n, t, d]) => (
            <div
              key={n}
              className="apex-glass-surface apex-glass-panel rounded-3xl p-8"
            >
              <span className="font-mono text-sm text-apex-accent-accessible dark:text-apex-accent">
                {n}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{t}</h3>
              <p className="mt-3 text-secondary">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Action href="/products">Browse products</Action>
        </div>
      </section>
      <EnquiryBand title="Need a product document?" />
    </main>
  );
}
