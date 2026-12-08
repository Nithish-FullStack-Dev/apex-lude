import type { Metadata } from "next";
import { Footer, RangeExplorer, SiteHeader } from "../components/experience/ApexExperience";

export const metadata: Metadata = {
  title: "Lubricant Ranges",
  description: "Explore Apex automotive and industrial lubricant families by category, application, and grade.",
};

export default function ProductsPage() {
  return <><SiteHeader/><main><section className="inner-hero section-shell"><p className="eyebrow"><span className="eyebrow-mark"/> PRODUCT PORTFOLIO / 01</p><h1>Find the right<br/><em>direction.</em></h1><p>From engine oils to specialized industrial fluids, explore the Apex range by application and category.</p><span className="inner-hero-side">AUTOMOTIVE / INDUSTRIAL / MARINE</span></section><RangeExplorer/></main><Footer/></>;
}
