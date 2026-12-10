import type { Metadata } from "next";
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
  title: "Manufacturing & Technology",
  description:
    "Learn about Apex Lubricants' Ajman factory and discuss formulation and supply requirements.",
};

export default function ManufacturingPage() {
  return (
    <main>
      <PageHero
        label="Manufacturing / 04"
        title="Formulated for"
        accent="the work ahead."
        description="Apex Lubricants Factory LLC lists an Ajman factory supporting its automotive and industrial product portfolio."
        image="/assets/images/manufacturing_blending_plant_1795415831959.jpg"
      />
      <section
        className={`${shell} ${section} grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20`}
      >
        <div>
          <Label>Ajman / UAE</Label>
          <h2 className={`${heading} mt-6`}>
            From product brief to{" "}
            <span className="text-primary">application.</span>
          </h2>
          <p className="mt-7 max-w-xl text-description leading-8 text-muted">
            The published portfolio covers passenger and commercial engine oils,
            industrial fluids, greases and service products. Each application
            has its own viscosity and performance requirements. Our team can
            discuss the suitable range and available technical documentation for
            your requirement.
          </p>
          <div className="mt-8">
            <Action href="/contact">Ask a technical question</Action>
          </div>
        </div>
        <ImagePanel
          src="/assets/images/manufacturing_blending_plant_1795415831959.jpg"
          alt="Illustrative view of industrial blending equipment"
          className="h-[380px] md:h-[600px]"
        />
      </section>
      <section className="bg-secondary py-20 md:py-28">
        <div className={shell}>
          <Label>Working with the range</Label>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              [
                "01",
                "Define the duty",
                "Share the machine, operating environment and the equipment maker's stated lubricant requirements.",
              ],
              [
                "02",
                "Match the range",
                "Use the listed application, grade and formulation information to narrow the appropriate product family.",
              ],
              [
                "03",
                "Confirm the details",
                "Request current technical data, packaging and supply details before selecting a specific product.",
              ],
            ].map(([number, title, copy]) => (
              <div key={number} className="border-t border-primary pt-6">
                <span className="text-label-small text-primary">{number}</span>
                <h3 className="mt-8 font-heading text-heading-h3">{title}</h3>
                <p className="mt-4 text-description leading-7 text-muted">
                  {copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <EnquiryBand title="Have a formulation or supply question?" />
    </main>
  );
}
