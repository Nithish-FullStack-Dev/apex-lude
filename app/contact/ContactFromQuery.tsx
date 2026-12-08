"use client";

import { useSearchParams } from "next/navigation";
import { Contact } from "../components/experience/ApexExperience";
import { PRODUCT_CATEGORIES } from "../data/apexData";

export function ContactFromQuery() {
  const params = useSearchParams();
  const requested = params.get("product");
  const product = PRODUCT_CATEGORIES.find(item => item.title === requested)?.title ?? null;
  return <Contact key={product ?? "default"} selected={product} />;
}
