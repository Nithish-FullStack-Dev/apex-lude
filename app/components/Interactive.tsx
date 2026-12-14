"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Search } from "lucide-react";
import { INDUSTRY_SECTORS, PRODUCT_CATEGORIES } from "../data/apexData";
import { PRODUCT_VISUALS } from "../data/visualAssets";
import { filterProductsByQuery } from "../utils/apexLogic";
import { AnimatedCounter, ImageReveal } from "./motion/Motion";
import { heading, shell } from "./ui";

gsap.registerPlugin(ScrollTrigger);

export { ScrollReveal as MotionStage } from "./motion/Motion";

export function ProductFinder({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [application, setApplication] = useState("All applications");

  const options = [
    "All applications",
    "Passenger Vehicles",
    "Heavy-Duty Trucks & Buses",
    "Industrial Hydraulic Presses",
    "Power Generation & Turbines",
    "Rolling & Plain Bearings",
  ];

  const results = useMemo(
    () =>
      filterProductsByQuery(PRODUCT_CATEGORIES, query).filter(
        (p) =>
          application === "All applications" ||
          p.applications.includes(application),
      ),
    [query, application],
  );

  return (
    <div className="border border-line bg-secondary p-5 sm:p-8 lg:p-10">
      <div className="grid gap-5 md:grid-cols-[1fr_260px]">
        <label className="block">
          <span className="mb-3 block text-label-compact font-bold uppercase tracking-widest text-primary">
            Search by grade, type or use
          </span>

          <span className="flex items-center gap-3 border-b border-line pb-3">
            <Search size={19} className="shrink-0 text-primary" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try 15W-40, hydraulic, gear..."
              className="w-full min-w-0 bg-transparent text-description outline-none placeholder:text-muted"
            />
          </span>
        </label>

        <label className="block">
          <span className="mb-3 block text-label-compact font-bold uppercase tracking-widest text-primary">
            Application
          </span>

          <select
            value={application}
            onChange={(e) => setApplication(e.target.value)}
            className="w-full border-b border-line bg-secondary pb-3 text-description outline-none"
          >
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <div
        className={`mt-8 grid gap-3 ${
          compact ? "lg:grid-cols-2" : "lg:grid-cols-2"
        }`}
        aria-live="polite"
      >
        {results.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="group grid grid-cols-[1.5rem_1fr_auto] items-center gap-4 border-t border-line py-4 transition-colors hover:text-primary"
          >
            <span className="text-label-compact text-primary">{p.index}</span>

            <span>
              <strong className="block font-heading text-subheading font-medium">
                {p.title}
              </strong>

              <small className="mt-1 block text-description leading-6 text-muted md:leading-7">
                {p.applications.slice(0, 2).join(" · ")}
              </small>
            </span>

            <ArrowUpRight
              size={19}
              className="text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        ))}

        {results.length === 0 && (
          <p className="py-8 text-description leading-7 text-muted">
            No matching range. Try a different grade or contact us for guidance.
          </p>
        )}
      </div>
    </div>
  );
}

export function IndustrySelector() {
  const [active, setActive] = useState(0);

  const item = INDUSTRY_SECTORS[active];

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        {INDUSTRY_SECTORS.map((sector, i) => (
          <button
            key={sector.id}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            className={`group flex w-full items-center gap-5 border-t border-line py-5 text-left transition-colors hover:text-primary ${
              active === i ? "text-primary" : "text-foreground"
            }`}
          >
            <span className="text-label-compact text-primary">0{i + 1}</span>

            <span className="font-heading text-subheading-large font-medium tracking-tight">
              {sector.name}
            </span>

            <ArrowUpRight
              size={18}
              className="ml-auto transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </button>
        ))}
      </div>

      <div>
        <ImageReveal
          key={item.id}
          src={item.imageUrl}
          alt={item.imageAlt}
          className="aspect-[4/3]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />

        <div className="mt-5 flex flex-wrap justify-between gap-4 border-t border-line pt-4">
          <div>
            <h3 className="font-heading text-heading-h3">{item.subtitle}</h3>

            <p className="mt-3 max-w-lg text-description leading-7 text-muted md:leading-8">
              {item.description}
            </p>
          </div>

          <Link
            href={`/industries#${item.id}`}
            className="inline-flex items-center gap-2 text-button-large uppercase tracking-widest text-primary"
          >
            Explore
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ProductVisual({ index, alt }: { index: number; alt: string }) {
  const visual = PRODUCT_VISUALS[index];

  return (
    <Image
      src={visual.src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

const featured = [
  PRODUCT_CATEGORIES[0],
  PRODUCT_CATEGORIES[4],
  PRODUCT_CATEGORIES[5],
];

const featuredVisuals = [
  PRODUCT_VISUALS[0],
  PRODUCT_VISUALS[4],
  PRODUCT_VISUALS[5],
];

export function FeaturedRange() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className={shell}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-label font-bold uppercase tracking-[0.22em] text-primary">
              The portfolio / In focus
            </p>

            <h2 className={`${heading} mt-6`}>
              Engineered for{" "}
              <span className="text-primary">every performance.</span>
            </h2>
          </div>

          <p className="max-w-lg text-description leading-relaxed text-muted lg:justify-self-end">
            Discover our featured lubricant ranges, developed to support
            automotive performance, industrial applications and diverse
            operating requirements across different industries.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-5 border-y border-line py-6">
          <span className="font-heading text-stat font-semibold leading-none tracking-tight text-primary">
            08
          </span>

          <div>
            <h3 className="font-heading text-heading-h3 font-semibold">
              Product Families
            </h3>

            <p className="mt-2 text-description text-muted">
              Automotive and industrial lubrication solutions.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-12 md:gap-16 lg:gap-20">
          {featured.map((product, index) => {
            const isReversed = index % 2 !== 0;
            const visual = featuredVisuals[index];

            return (
              <article
                key={product.id}
                className="grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <div
                  className={`relative aspect-[4/3] min-w-0 overflow-hidden bg-secondary ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div
                  className={`flex min-w-0 flex-col items-start justify-center ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="text-label font-bold uppercase tracking-[0.22em] text-primary">
                    Featured Range / {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-5 font-heading text-heading-h3-display font-semibold leading-[1.1] tracking-[-0.055em]">
                    {product.title}
                  </h3>

                  <p className="mt-6 text-description leading-relaxed text-muted">
                    {product.description}
                  </p>

                  <div className="mt-8 w-full border-y border-line py-5">
                    <span className="text-label font-semibold uppercase tracking-widest text-primary">
                      Technical Overview
                    </span>

                    <p className="mt-3 text-description leading-relaxed text-muted">
                      {product.technicalLabel}
                    </p>
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-8 inline-flex items-center gap-4 border-b border-primary pb-2 text-button-large font-bold uppercase tracking-widest text-primary"
                  >
                    Explore Range
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
