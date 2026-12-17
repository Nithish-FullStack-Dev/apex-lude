"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, Droplets, Factory } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../data/apexData";
import { Action, ImagePanel, Label, heading, shell, section } from "./ui";
import { useState } from "react";
import Image from "next/image";

import { ChevronLeft, ChevronRight } from "lucide-react";

const visuals = [
  {
    src: "/assets/images/apex-lube-heritage.jpg",
    alt: "Apex Lub Oil Company oil drums",
    title: "Automotive & Industrial Lubricants",
  },
  {
    src: "/assets/images/apex-lube-blending.jpg",
    alt: "Lubricant flowing across metal gears",
    title: "Lubricant Blending Solutions",
  },
];

const images = [
  "/assets/images/1.png",
  "/assets/images/2.png",
  "/assets/images/3.png",
  "/assets/images/4.png",
  "/assets/images/5.png",
  "/assets/images/manufacturing_blending_plant_1795415831959.jpg",
  "/assets/images/apex-lube-blending.jpg",
  "/assets/images/5.png",
];
export function ProductImage({
  index,
  title,
  contain = false,
}: {
  index: number;
  title: string;
  contain?: boolean;
}) {
  return (
    <ImagePanel
      src={images[index] ?? images[0]}
      alt={title + " product or application visual"}
      contain={contain}
      className="h-[280px] sm:h-[360px]"
    />
  );
}

export function AboutVisual() {
  return (
    <div className="apex-glass-surface apex-glass-panel rounded-[24px] p-3">
      <div className="relative aspect-[1.55] overflow-hidden rounded-[16px]">
        <Image
          src="/assets/images/apex-lube-heritage.jpg"
          alt="Apex Lub Oil Company oil drums"
          fill
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#171914]/95 px-4 py-3 text-white backdrop-blur-md md:inset-x-4 md:bottom-4 md:px-5">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-apex-accent md:text-xs">
              Apex Lube
            </p>

            <p className="mt-1 font-display text-sm font-bold md:text-base">
              Automotive & Industrial Lubricants
            </p>
          </div>

          <span className="hidden font-mono text-xs tracking-wider text-white/80 sm:block">
            EST. 1988
          </span>
        </div>
      </div>
    </div>
  );
}

export function AboutPreview({ full = false }: { full?: boolean }) {
  const highlights = [
    {
      label: "Origin",
      title: "Established in 1988",
      description:
        "Founded in Hyderabad in 1988, building expertise in lubricant manufacturing.",
      icon: CalendarDays,
    },
    {
      label: "Applications",
      title: "Automotive & Industrial",
      description:
        "Lubrication solutions for vehicles, industrial machinery and equipment.",
      icon: Factory,
    },
    {
      label: "Portfolio",
      title: "Lubricant Solutions",
      description:
        "Automotive oils, industrial lubricants, greases and specialty products.",
      icon: Droplets,
    },
  ];

  return (
    <section id="about" className={shell + " " + section}>
      {/* Top section */}
      <div className="grid items-center gap-8 lg:grid-cols-2 xl:gap-16">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-apex-accent" />

            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-apex-accent-accessible dark:text-apex-accent">
              About Apex Lube
            </span>
          </div>

          <h2 className="font-display text-[clamp(2.3rem,3.5vw,4.5rem)] font-extrabold uppercase leading-[1.06] tracking-[-0.045em] text-foreground">
            Lubrication Solutions{" "}
            <span className="text-apex-accent-accessible dark:text-apex-accent">
              Since 1988.
            </span>
          </h2>

          <div className="mt-7 space-y-4">
            <p className="text-base leading-[1.8] text-secondary md:text-lg">
              Established in Hyderabad in 1988, Apex Lub Oil Company focuses on
              automotive and industrial lubrication solutions. The company’s
              activities include formulation, manufacturing, packaging and
              marketing of lubricants.
            </p>

            <p className="text-base leading-[1.8] text-secondary">
              Its product portfolio includes automotive oils, industrial
              lubricants, greases and specialty products for a wide range of
              vehicles and industrial applications.
            </p>

            {full && (
              <p className="text-base leading-[1.8] text-secondary">
                Lubricant blending facilities support the company’s
                manufacturing operations and product development.
              </p>
            )}
          </div>

          {/* Button moved above the cards */}
          <div className="mt-6">
            <Action href={full ? "/manufacturing" : "/about"}>
              {full ? "Explore manufacturing" : "Discover our story"}
            </Action>
          </div>
        </div>

        {/* Single image */}
        <AboutVisual />
      </div>

      {/* Cards below the entire section */}
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.label}
              className="apex-glass-surface apex-glass-adaptive rounded-[20px] p-6 transition duration-300 hover:-translate-y-1 md:p-8"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-apex-accent-accessible dark:text-apex-accent">
                  {item.label}
                </span>

                <Icon
                  size={21}
                  strokeWidth={1.6}
                  className="text-apex-accent"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold leading-snug text-foreground">
                {item.title}
              </h3>

              <p className="mt-3 text-base leading-[1.7] text-secondary">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function ProductPortfolio({ limit }: { limit?: number }) {
  const items = limit ? PRODUCT_CATEGORIES.slice(0, limit) : PRODUCT_CATEGORIES;
  return (
    <section id="products" className={shell + " " + section}>
      <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <Label>Product portfolio</Label>
          <h2 className={heading + " mt-5"}>
            Lubricants for{" "}
            <span className="text-apex-accent-accessible dark:text-apex-accent">
              every working day.
            </span>
          </h2>
        </div>
        <p className="max-w-xl text-lg leading-8 text-secondary">
          Explore established product families across automotive, industrial and
          maintenance applications. Ask our team for current product details
          before selecting a grade.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((p, i) => (
          <article
            key={p.id}
            className="apex-glass-surface apex-glass-panel apex-glass-interactive grid gap-5 rounded-3xl p-5 transition duration-300 hover:-translate-y-1 sm:grid-cols-[.8fr_1fr] sm:items-center"
          >
            <ProductImage index={i} title={p.title} contain={false} />
            <div className="p-2">
              <p className="font-mono text-xs text-apex-accent-accessible dark:text-apex-accent">
                {p.index} / LUBRICANT RANGE
              </p>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight">
                {p.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-secondary">
                {p.description}
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">
                Applications
              </p>
              <p className="mt-1 text-sm text-secondary">
                {p.applications.slice(0, 2).join(" · ")}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={"/products/" + p.id}
                  className="inline-flex items-center gap-1 text-sm font-bold text-apex-accent-accessible dark:text-apex-accent"
                >
                  Explore Products <ArrowUpRight size={15} />
                </Link>
                <Link
                  href={"/contact?product=" + encodeURIComponent(p.title)}
                  className="text-sm font-semibold text-foreground underline decoration-apex-accent underline-offset-4"
                >
                  Enquire
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      {limit && (
        <div className="mt-10 text-center">
          <Action href="/products">View full portfolio</Action>
        </div>
      )}
    </section>
  );
}

export function ManufacturingPreview() {
  return (
    <section className={shell + " " + section}>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <ImagePanel
          src="/assets/images/manufacturing_blending_plant_1795415831959.jpg"
          alt="Illustrative lubricant blending equipment"
          className="h-[340px] md:h-[540px]"
        />
        <div className="apex-glass-surface apex-glass-elevated rounded-3xl p-8 md:p-12">
          <Label>Manufacturing & blending</Label>
          <h2 className={heading + " mt-5"}>
            Precision in{" "}
            <span className="text-apex-accent-accessible dark:text-apex-accent">
              Every Blend.
            </span>
          </h2>
          <p className="mt-6 leading-8 text-secondary">
            The historical Apex Lub Oil Company page describes formulation,
            manufacturing, packaging and marketing of lubricants, supported by
            blending facilities. These activities connect product development
            with practical automotive and industrial needs.
          </p>
          <div className="mt-8">
            <Action href="/manufacturing">Explore the process</Action>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Values() {
  const values = [
    [
      "Lubricant formulation",
      "The historical company profile describes formulation across automotive and industrial lubricant categories.",
    ],
    [
      "Manufacturing experience",
      "The business traces its Hyderabad lubricant operations to 1988.",
    ],
    [
      "Application breadth",
      "The portfolio covers automotive oils, industrial lubricants, greases and specialty products.",
    ],
    [
      "Product selection support",
      "Discuss the intended machine or vehicle and request current product information before use.",
    ],
  ];
  return (
    <section className={shell + " " + section}>
      <Label>Why Apex Lube</Label>
      <h2 className={heading + " mt-5 max-w-3xl"}>
        Made for the demands{" "}
        <span className="text-apex-accent-accessible dark:text-apex-accent">
          that matter.
        </span>
      </h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {values.map(([title, copy], i) => (
          <article
            key={title}
            className="apex-glass-surface apex-glass-adaptive rounded-3xl p-7"
          >
            <span className="font-mono text-sm text-apex-accent-accessible dark:text-apex-accent">
              0{i + 1}
            </span>
            <h3 className="mt-8 font-display text-2xl font-bold">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-secondary">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Heritage() {
  return (
    <section className={shell + " py-12"}>
      <div className="apex-glass-surface apex-glass-orange grid gap-6 rounded-3xl p-8 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:p-12">
        <strong className="font-display text-[clamp(4rem,10vw,9rem)] font-extrabold leading-none text-apex-accent-accessible dark:text-apex-accent">
          1988
        </strong>
        <div>
          <Label>Hyderabad heritage</Label>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
            A documented beginning.
          </h2>
          <p className="mt-3 max-w-2xl text-secondary">
            The historical Apex Lub Oil Company page records 1988 as its
            establishment year in Hyderabad.
          </p>
        </div>
      </div>
    </section>
  );
}
export function FAQ() {
  const items = [
    [
      "What lubricant categories are available?",
      "The portfolio covers automotive oils, industrial lubricants, greases and specialty products. Browse the product page for the current category overview.",
    ],
    [
      "Are industrial lubricants and greases available?",
      "Yes. Both are listed in the historical company profile and represented in the product portfolio.",
    ],
    [
      "How can I enquire about a product?",
      "Open any product family and use its enquiry link, or complete the contact form with your application details.",
    ],
    [
      "How can I request product specifications?",
      "Use the enquiry form and include the product family and intended application. Ask for the current technical data for the exact product and grade.",
    ],
  ];
  return (
    <section className={shell + " " + section}>
      <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Label>Frequently asked questions</Label>
          <h2 className={heading + " mt-5"}>
            Good questions.{" "}
            <span className="text-apex-accent-accessible dark:text-apex-accent">
              Clear answers.
            </span>
          </h2>
        </div>
        <div className="apex-glass-surface apex-glass-panel rounded-3xl p-6 md:p-8">
          {items.map(([q, a]) => (
            <details
              key={q}
              className="group border-b border-line py-5 last:border-0"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold marker:hidden">
                {q}
                <span className="text-apex-accent transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 pr-6 leading-7 text-secondary">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
