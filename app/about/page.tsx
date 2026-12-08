import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Footer, SiteHeader } from "../components/experience/ApexExperience";
import { APEX_CONTACT, PRODUCT_CATEGORIES } from "../data/apexData";

export const metadata: Metadata = { title: "About Apex", description: "Learn about Apex Lubricants Factory LLC, its UAE locations and its automotive and industrial lubricant portfolio." };

export default function AboutPage() {
  return <><SiteHeader/><main><section className="inner-hero about-hero section-shell"><p className="eyebrow"><span className="eyebrow-mark"/> THE COMPANY / 02</p><h1>Driven by<br/><em>what moves us.</em></h1><p>Apex Lubricants Factory LLC connects a broad automotive and industrial lubricant portfolio with the demands of real world applications.</p></section><section className="about-editorial section-shell"><div className="about-editorial-image"><Image src="/assets/images/manufacturing_blending_plant_1795415831959.jpg" alt="Illustrative industrial blending environment" fill sizes="(max-width: 800px) 100vw, 50vw"/></div><div><p className="eyebrow"><span className="eyebrow-mark"/> FROM THE UAE</p><h2>One range.<br/><em>Many demands.</em></h2><p>Based in the UAE, Apex serves automotive, heavy duty and industrial applications. The portfolio covers {PRODUCT_CATEGORIES.length} product families, from passenger vehicle oils to hydraulic fluids, greases, coolants and brake fluids.</p><p>Our Dubai office and Ajman factory provide direct points of contact for product and supply enquiries.</p><Link href="/products" className="action">Explore the portfolio <ArrowUpRight size={18}/></Link></div></section><section className="location-section section-shell"><p className="eyebrow"><span className="eyebrow-mark"/> FIND US</p><h2>Connected by<br/><em>purpose.</em></h2><div className="location-grid"><div><span>01 / OFFICE</span><h3>Dubai</h3><p>{APEX_CONTACT.dubaiOffice}</p></div><div><span>02 / FACTORY</span><h3>Ajman</h3><p>{APEX_CONTACT.ajmanFactory}</p></div></div></section></main><Footer/></>;
}
