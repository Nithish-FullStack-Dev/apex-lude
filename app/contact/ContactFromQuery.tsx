"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "../components/ContactForm";
import { PRODUCT_CATEGORIES } from "../data/apexData";

export function ContactFromQuery() {
  const requested = useSearchParams().get("product");
  const selected = PRODUCT_CATEGORIES.find((p) => p.title === requested)?.title;
  return <ContactForm key={selected ?? "general"} selected={selected} />;
}
