import type { Metadata } from "next";
import {
  AboutPreview,
  Heritage,
  ManufacturingPreview,
  Values,
} from "../components/Marketing";
import { EnquiryBand, PageHero } from "../components/ui";
export const metadata: Metadata = {
  title: "About Us",
  description:
    "Apex Lube's Hyderabad lubricant heritage, product focus and manufacturing story.",
};
export default function AboutPage() {
  return (
    <main>
      <PageHero
        label="About Apex Lube / 01"
        title="A legacy of"
        accent="lubrication."
        description="A Hyderabad story focused on automotive and industrial lubricants since 1988."
        image="/assets/images/manufacturing_blending_plant_1795415831959.jpg"
      />
      <AboutPreview full />
      <Heritage />
      <ManufacturingPreview />
      <Values />
      <EnquiryBand title="Let's talk about your application." />
    </main>
  );
}
