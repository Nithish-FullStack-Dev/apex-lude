import type { Metadata } from "next";
import { ManufacturingPreview } from "../components/Marketing";
import {
  EnquiryBand,
  ImagePanel,
  Label,
  PageHero,
  heading,
  shell,
  section,
} from "../components/ui";
export const metadata: Metadata = {
  title: "Manufacturing & Blending",
  description:
    "Learn about the formulation, blending, manufacture and packaging described in Apex Lub Oil Company's historical profile.",
};
const steps = [
  [
    "01",
    "Formulation",
    "Lubricant formulation across automotive and industrial product families.",
  ],
  [
    "02",
    "Blending",
    "The historical profile describes lubricant blending facilities supporting production.",
  ],
  [
    "03",
    "Manufacturing",
    "Manufacture of automotive oils, industrial lubricants, greases and specialty products.",
  ],
  [
    "04",
    "Packaging & marketing",
    "Packaging and marketing are identified as part of the company's activities.",
  ],
];
export default function ManufacturingPage() {
  return (
    <main>
      <PageHero
        label="Manufacturing / 04"
        title="Precision in"
        accent="every blend."
        description="From formulation and blending to packaged lubricant products."
        image="/assets/images/manufacturing_blending_plant_1795415831959.jpg"
      />
      <ManufacturingPreview />
      <section className={shell + " " + section}>
        <Label>How the business works</Label>
        <h2 className={heading + " mt-5 max-w-4xl"}>
          A connected{" "}
          <span className="text-apex-accent-accessible dark:text-apex-accent">
            process.
          </span>
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {steps.map(([n, t, d]) => (
            <div
              key={n}
              className="apex-glass-surface apex-glass-adaptive rounded-3xl p-8"
            >
              <span className="font-mono text-sm text-apex-accent-accessible dark:text-apex-accent">
                {n}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold">{t}</h3>
              <p className="mt-3 text-secondary">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <ImagePanel
            src="/assets/images/apex-lube-heritage.jpg"
            alt="Oil drums shown on the historical Apex Lub Oil Company page"
            contain
            className="h-80"
          />
          <ImagePanel
            src="/assets/images/apex-lube-blending.jpg"
            alt="Lubricant flowing across metal gears on the historical company page"
            contain
            className="h-80"
          />
        </div>
      </section>
      <EnquiryBand title="Have a product or supply question?" />
    </main>
  );
}
