import type { Metadata } from "next";
import { APEX_CONTACT, PRODUCT_CATEGORIES } from "../data/apexData";
import {
  Action,
  EnquiryBand,
  ImagePanel,
  Label,
  PageHero,
  heading,
  section,
  shell,
} from "../components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Apex Lubricants Factory LLC, its UAE locations and automotive and industrial portfolio.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        label="The company / 01"
        title="Built around"
        accent="what moves."
        description="Apex Lubricants Factory LLC connects a broad lubricant portfolio with automotive, commercial and industrial applications."
        image="/assets/images/manufacturing_blending_plant_1795415831959.jpg"
      />
      <section
        className={`${shell} ${section} grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20`}
      >
        <ImagePanel
          src="/assets/images/industry_automotive_performance_1795415831855.jpg"
          alt="Illustrative automotive engine assembly"
          className="h-[400px] md:h-[620px]"
          direction="left"
        />
        <div>
          <Label>Our focus</Label>
          <h2 className={`${heading} mt-6`}>
            One range. <span className="text-primary">Many demands.</span>
          </h2>
          <p className="mt-7 text-description leading-8 text-muted">
            The existing portfolio spans {PRODUCT_CATEGORIES.length} product
            families: engine oils, gear and transmission fluids, hydraulic oils,
            industrial lubricants, greases, coolants and brake fluids. Product
            selection starts with the equipment and the operating conditions.
          </p>
          <p className="mt-5 text-description leading-8 text-muted">
            Our Dubai office and Ajman factory give customers, distributors and
            businesses direct routes for product and supply discussions.
          </p>
          <div className="mt-8">
            <Action href="/products">Explore the portfolio</Action>
          </div>
        </div>
      </section>
      <section className="bg-secondary py-20 md:py-28">
        <div className={shell}>
          <Label>Where to find us</Label>
          <h2 className={`${heading} mt-6 max-w-3xl`}>
            Connected by <span className="text-primary">purpose.</span>
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="border-t border-primary pt-6">
              <span className="text-label-small text-primary">01 / OFFICE</span>
              <h3 className="mt-8 font-heading text-heading-h3-large">Dubai</h3>
              <p className="mt-5 max-w-md text-description leading-7 text-muted">
                {APEX_CONTACT.dubaiOffice}
              </p>
            </div>
            <div className="border-t border-primary pt-6">
              <span className="text-label-small text-primary">
                02 / FACTORY
              </span>
              <h3 className="mt-8 font-heading text-heading-h3-large">Ajman</h3>
              <p className="mt-5 max-w-md text-description leading-7 text-muted">
                {APEX_CONTACT.ajmanFactory}
              </p>
            </div>
          </div>
        </div>
      </section>
      <EnquiryBand title="Let’s talk about your application." />
    </main>
  );
}
