import type { Metadata } from "next";
import { ProductFinder } from "../components/Interactive";
import {
  EnquiryBand,
  Label,
  PageHero,
  heading,
  section,
  shell,
} from "../components/ui";

export const metadata: Metadata = {
  title: "Product Ranges",
  description:
    "Browse Apex lubricant ranges by product family, grade and application.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        label="Product portfolio / 02"
        title="Find the right"
        accent="direction."
        description="Browse the available automotive and industrial lubricant families. Search by grade or application, then confirm the exact product requirements with our team."
        image="/assets/images/1.png"
      />
      <section className={`${shell} ${section}`}>
        <div className="mb-10 grid gap-6 lg:grid-cols-2">
          <div>
            <Label>Explore the range</Label>
            <h2 className={`${heading} mt-6`}>
              From engine to <span className="text-primary">industry.</span>
            </h2>
          </div>
          <p className="max-w-lg self-end text-description leading-8 text-muted">
            Category information is an overview. Always check the current
            technical sheet, equipment requirements and packaging availability
            for the product you select.
          </p>
        </div>
        <ProductFinder />
      </section>
      <EnquiryBand title="Need help selecting a grade?" />
    </main>
  );
}
