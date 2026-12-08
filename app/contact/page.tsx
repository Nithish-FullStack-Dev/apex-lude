import type { Metadata } from "next";
import { Suspense } from "react";
import { Contact, Footer, SiteHeader } from "../components/experience/ApexExperience";
import { ContactFromQuery } from "./ContactFromQuery";

export const metadata: Metadata = { title: "Contact Apex", description: "Contact Apex Lubricants about product selection, applications and supply." };

export default function ContactPage() {
  return <><SiteHeader/><main><section className="inner-hero section-shell"><p className="eyebrow"><span className="eyebrow-mark"/> CONTACT / 03</p><h1>Let&apos;s get<br/><em>moving.</em></h1><p>Share your requirement with the Apex team. We can discuss product ranges, grades and supply needs.</p></section><Suspense fallback={<Contact selected={null}/>}><ContactFromQuery/></Suspense></main><Footer/></>;
}
