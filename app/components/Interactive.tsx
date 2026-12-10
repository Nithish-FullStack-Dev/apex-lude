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
  const root = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);

  const [active, setActive] = useState(0);

  useEffect(() => {
    if (
      !root.current ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !matchMedia("(min-width: 1024px)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          const next = Math.min(
            featured.length - 1,
            Math.floor(self.progress * featured.length),
          );

          if (next !== activeRef.current) {
            activeRef.current = next;
            setActive(next);
          }
        },
      });
    }, root);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (
      !visual.current ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const image = visual.current.querySelector("img");

    if (!image) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        visual.current,
        {
          clipPath: "inset(0 0 100% 0)",
          opacity: 0.65,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 0.8,
          ease: "power3.inOut",
          clearProps: "clipPath,opacity",
        },
      );

      gsap.fromTo(
        image,
        {
          scale: 1.14,
          yPercent: 3,
        },
        {
          scale: 1,
          yPercent: 0,
          duration: 1.1,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    }, visual);

    return () => context.revert();
  }, [active]);

  const product = featured[active];

  return (
    <section ref={root} className="relative lg:h-[230vh]">
      <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-16 sm:px-8 lg:sticky lg:top-0 lg:h-svh lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16 lg:px-14 2xl:px-20">
        <div className="flex flex-col justify-center">
          <p className="text-label font-bold uppercase tracking-[0.22em] text-primary">
            The portfolio / In focus
          </p>

          <AnimatedCounter
            value={8}
            className="mt-7 font-heading text-stat leading-none font-semibold tracking-[-0.1em] text-primary"
          />

          <p className="mt-2 text-label-small uppercase tracking-widest text-muted">
            Product families
          </p>

          <div className="mt-12 border-t border-line pt-6">
            <span className="text-label-small text-primary">
              0{active + 1} / 03
            </span>

            <h3
              key={product.id}
              className="mt-4 max-w-lg font-heading text-heading-h3-display font-semibold leading-[1.08] tracking-[-0.055em]"
            >
              {product.title}
            </h3>

            <p className="mt-5 max-w-lg text-description leading-7 text-muted md:leading-8">
              {product.description}
            </p>

            <Link
              href={`/products/${product.id}`}
              className="group mt-7 inline-flex items-center gap-4 border-b border-primary pb-2 text-button-large font-bold uppercase tracking-widest text-primary"
            >
              Explore range
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-9 flex gap-2" aria-label="Featured product ranges">
            {featured.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.title}`}
                aria-pressed={active === index}
                onClick={() => {
                  activeRef.current = index;
                  setActive(index);
                }}
                className={`h-1.5 flex-1 transition-colors ${
                  active === index ? "bg-primary" : "bg-line hover:bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        <div
          ref={visual}
          className="relative min-h-[350px] overflow-hidden bg-secondary sm:min-h-[520px] lg:h-[72vh]"
        >
          <Image
            key={featuredVisuals[active].src}
            src={featuredVisuals[active].src}
            alt={featuredVisuals[active].alt}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />

          <span className="absolute right-5 bottom-5 text-label-compact font-bold uppercase tracking-widest text-foreground">
            {product.technicalLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
