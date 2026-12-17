"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { INDUSTRY_SECTORS, PRODUCT_CATEGORIES } from "../data/apexData";
export function ApplicationAccordion() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <div className="apex-glass-surface apex-glass-panel rounded-3xl p-5 md:p-8">
        {INDUSTRY_SECTORS.map((sector, i) => (
          <div key={sector.id} className="border-b border-line last:border-0">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-expanded={active === i}
              aria-controls={"sector-" + i}
              className="flex w-full items-center gap-5 py-5 text-left"
            >
              <span className="font-mono text-xs text-apex-accent-accessible dark:text-apex-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-display text-xl font-bold md:text-2xl">
                {sector.name}
              </span>
              <Plus
                size={19}
                className={
                  "text-apex-accent transition " +
                  (active === i ? "rotate-45" : "")
                }
              />
            </button>
            <div
              id={"sector-" + i}
              hidden={active !== i}
              className="pb-6 pl-10"
            >
              <p className="leading-7 text-secondary">{sector.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {sector.recommendedLines.map((name) => {
                  const p = PRODUCT_CATEGORIES.find((v) => v.title === name);
                  return (
                    p && (
                      <Link
                        key={name}
                        href={"/products/" + p.id}
                        className="apex-glass-subtle rounded-full px-3 py-1.5 text-xs font-semibold transition hover:text-apex-accent"
                      >
                        {name}
                      </Link>
                    )
                  );
                })}
              </div>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-apex-accent-accessible dark:text-apex-accent"
              >
                Enquire about this application <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="apex-glass-surface apex-glass-image-frame relative min-h-[400px] overflow-hidden rounded-3xl p-2.5">
        <div className="relative h-full min-h-[390px] overflow-hidden rounded-[1.2rem]">
          <Image
            key={active}
            src={INDUSTRY_SECTORS[active].imageUrl}
            alt={INDUSTRY_SECTORS[active].imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover motion-safe:animate-[fade-in_.45s_ease-out]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-7 text-white">
            <span className="font-mono text-xs text-apex-accent">
              APPLICATION {String(active + 1).padStart(2, "0")}
            </span>
            <p className="mt-1 font-display text-2xl font-bold">
              {INDUSTRY_SECTORS[active].name}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
