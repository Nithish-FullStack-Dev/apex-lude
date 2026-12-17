"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../data/apexData";
import { filterProductsByQuery } from "../utils/apexLogic";
import { ProductImage } from "./Marketing";

export function ProductFinder() {
  const [query, setQuery] = useState("");
  const [application, setApplication] = useState("All applications");
  const options = [
    "All applications",
    ...new Set(PRODUCT_CATEGORIES.flatMap((p) => p.applications)),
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
    <div>
      <div className="apex-glass-surface apex-glass-panel grid gap-5 rounded-3xl p-5 md:grid-cols-2 md:p-7">
        <label className="block">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-apex-accent-accessible dark:text-apex-accent">
            Search products
          </span>
          <span className="apex-glass-input mt-3 flex items-center gap-3 rounded-xl border border-line px-4">
            <Search size={18} className="text-apex-accent" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by category, grade or use"
              className="w-full bg-transparent py-3 text-foreground outline-none placeholder:text-muted"
            />
          </span>
        </label>
        <label className="block">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-apex-accent-accessible dark:text-apex-accent">
            Application
          </span>
          <select
            value={application}
            onChange={(e) => setApplication(e.target.value)}
            className="apex-glass-input mt-3 w-full rounded-xl border border-line px-4 py-3 text-foreground"
          >
            {options.map((o) => (
              <option
                key={o}
                value={o}
                className="bg-background text-foreground"
              >
                {o}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-6 font-mono text-xs text-muted" aria-live="polite">
        {results.length} product {results.length === 1 ? "family" : "families"}{" "}
        found
      </p>
      {results.length ? (
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          {results.map((p) => {
            const index = PRODUCT_CATEGORIES.indexOf(p);
            return (
              <article
                key={p.id}
                className="apex-glass-surface apex-glass-panel apex-glass-interactive grid gap-5 rounded-3xl p-5 transition hover:-translate-y-1 sm:grid-cols-[.8fr_1fr] sm:items-center"
              >
                <ProductImage index={index} title={p.title} contain />
                <div className="p-2">
                  <span className="font-mono text-xs text-apex-accent-accessible dark:text-apex-accent">
                    {p.index} / PRODUCT FAMILY
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-bold">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-secondary">
                    {p.description}
                  </p>
                  <p className="mt-4 text-xs text-muted">
                    Applications: {p.applications.slice(0, 2).join(" · ")}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-4">
                    <Link
                      href={"/products/" + p.id}
                      className="inline-flex items-center gap-1 text-sm font-bold text-apex-accent-accessible dark:text-apex-accent"
                    >
                      Explore Products <ArrowUpRight size={15} />
                    </Link>
                    <Link
                      href={"/contact?product=" + encodeURIComponent(p.title)}
                      className="text-sm font-semibold underline decoration-apex-accent underline-offset-4"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="apex-glass-surface apex-glass-subtle mt-5 rounded-2xl p-8 text-secondary">
          No matching product family. Try another application or search term.
        </div>
      )}
    </div>
  );
}
