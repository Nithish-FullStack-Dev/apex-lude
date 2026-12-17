import type { Metadata } from "next";
import { ProductFinder } from "../components/ProductFinder";
import {
  EnquiryBand,
  Label,
  PageHero,
  heading,
  shell,
  section,
} from "../components/ui";
export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Apex Lube automotive oils, industrial lubricants, greases and specialty product families.",
};
export default function ProductsPage() {
  return (
    <main>
      <PageHero
        label="Product portfolio / 02"
        title="Built to keep"
        accent="you moving."
        description="Explore lubricant families for vehicles, machinery and maintenance. Request current product information for your exact application."
        image="/assets/images/2.png"
      />
      <section className={shell + " " + section}>
        <Label>Product portfolio</Label>
        <h2 className={heading + " mt-5 mb-8"}>
          Find your{" "}
          <span className="text-apex-accent-accessible dark:text-apex-accent">
            range.
          </span>
        </h2>
        <ProductFinder />
      </section>
      <EnquiryBand title="Need help with a product range?" />
    </main>
  );
}
