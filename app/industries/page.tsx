import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRY_SECTORS, PRODUCT_CATEGORIES } from "../data/apexData";
import {
  EnquiryBand,
  ImagePanel,
  Label,
  PageHero,
  heading,
  section,
  shell,
} from "../components/ui";

export const metadata: Metadata = {
  title: "Industries & Applications",
  description:
    "Explore automotive, heavy duty, construction, manufacturing, marine and agricultural lubricant applications.",
};

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        label="Industries / 03"
        title="Across every"
        accent="working day."
        description="Discover the applications represented by our automotive and industrial lubricant portfolio."
        image="/assets/images/industry_heavy_industrial_1795415832052.jpg"
      />
      <section className={`${shell} ${section}`}>
        <Label>Applications</Label>
        <h2 className={`${heading} mt-6 max-w-4xl`}>
          From road fleets to{" "}
          <span className="text-primary">plant floors.</span>
        </h2>
        <div className="mt-14 space-y-20">
          {INDUSTRY_SECTORS.map((sector, index) => (
            <article
              id={sector.id}
              key={sector.id}
              className="grid scroll-mt-28 gap-8 border-t border-line pt-8 lg:grid-cols-2 lg:items-center lg:gap-16"
            >
              <div className={index % 2 ? "lg:order-2" : ""}>
                <span className="text-label text-primary">
                  0{index + 1} / 0{INDUSTRY_SECTORS.length}
                </span>
                <h3 className="mt-5 font-heading text-heading-h3-display font-semibold tracking-tight">
                  {sector.name}
                </h3>
                <p className="mt-3 text-description text-primary">
                  {sector.subtitle}
                </p>
                <p className="mt-6 max-w-xl text-description leading-8 text-muted">
                  {sector.description}
                </p>
                <p className="mt-5 text-description leading-6 text-muted">
                  Application focus: {sector.operatingFocus}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {sector.recommendedLines.map((name) => {
                    const product = PRODUCT_CATEGORIES.find(
                      (p) => p.title === name,
                    );
                    return (
                      product && (
                        <Link
                          key={name}
                          href={`/products/${product.id}`}
                          className="inline-flex items-center gap-2 border border-line px-3 py-2 text-button-compact uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
                        >
                          {name}
                          <ArrowUpRight size={13} />
                        </Link>
                      )
                    );
                  })}
                </div>
              </div>
              <ImagePanel
                src={sector.imageUrl}
                alt={sector.imageAlt}
                className="h-[320px] sm:h-[440px]"
                direction={index % 2 ? "left" : "right"}
              />
            </article>
          ))}
        </div>
      </section>
      <EnquiryBand title="Tell us about the equipment you run." />
    </main>
  );
}
