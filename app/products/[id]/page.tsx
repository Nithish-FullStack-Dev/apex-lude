import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../../data/apexData";
import { ProductImage } from "../../components/Marketing";
import {
  Action,
  EnquiryBand,
  Label,
  heading,
  shell,
  section,
} from "../../components/ui";
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((p) => ({ id: p.id }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = PRODUCT_CATEGORIES.find((v) => v.id === id);
  return { title: p?.title ?? "Product range", description: p?.description };
}
export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const index = PRODUCT_CATEGORIES.findIndex((p) => p.id === id);
  if (index < 0) notFound();
  const p = PRODUCT_CATEGORIES[index];
  const related = PRODUCT_CATEGORIES.filter((v) => v.id !== id).slice(0, 3);
  return (
    <main>
      <section
        className={
          shell + " grid gap-10 pt-36 pb-16 lg:grid-cols-2 lg:items-center"
        }
      >
        <div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-apex-accent"
          >
            <ArrowLeft size={16} /> All products
          </Link>
          <div className="mt-12">
            <Label>Product family / {p.index}</Label>
          </div>
          <h1 className="mt-5 font-display text-[clamp(3rem,6vw,6rem)] font-extrabold leading-[1.02] tracking-tight">
            {p.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-secondary">
            {p.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Action href={"/contact?product=" + encodeURIComponent(p.title)}>
              Enquire about this range
            </Action>
            <Action href="/products" outline>
              All products
            </Action>
          </div>
        </div>
        <ProductImage index={index} title={p.title} contain />
      </section>
      <section className={shell + " " + section}>
        <div className="apex-glass-surface apex-glass-panel grid gap-10 rounded-3xl p-7 md:p-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <Label>Range information</Label>
            <h2 className={heading + " mt-5"}>
              The right fit for{" "}
              <span className="text-apex-accent-accessible dark:text-apex-accent">
                the task.
              </span>
            </h2>
            <p className="mt-6 leading-7 text-secondary">
              The following details come from the existing catalog. Confirm the
              exact formulation, viscosity, approvals and pack size against the
              current product technical sheet before selection.
            </p>
          </div>
          <div className="grid gap-7 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-apex-accent-accessible dark:text-apex-accent">
                Applications
              </h3>
              <ul className="mt-4 grid gap-2">
                {p.applications.map((a) => (
                  <li
                    key={a}
                    className="apex-glass-subtle rounded-xl p-3 text-sm text-secondary"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-apex-accent-accessible dark:text-apex-accent">
                Listed grades / types
              </h3>
              <ul className="mt-4 grid gap-2">
                {p.viscosityGrades.map((a) => (
                  <li
                    key={a}
                    className="apex-glass-subtle rounded-xl p-3 text-sm text-secondary"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-2">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-apex-accent-accessible dark:text-apex-accent">
                Existing catalog specifications
              </h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {p.specifications.map((a) => (
                  <li
                    key={a}
                    className="apex-glass-subtle rounded-xl p-3 text-sm text-secondary"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-semibold text-apex-accent-accessible dark:text-apex-accent sm:col-span-2"
            >
              Request current specifications <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className={shell + " pb-20"}>
        <Label>Related products</Label>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.id}
              href={"/products/" + item.id}
              className="apex-glass-surface apex-glass-adaptive apex-glass-interactive rounded-2xl p-6 transition hover:-translate-y-1"
            >
              <span className="font-mono text-xs text-apex-accent">
                {item.index}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">
                {item.title}
              </h3>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-secondary">
                Explore range <ArrowUpRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <EnquiryBand title={"Discuss " + p.title + " with us."} />
    </main>
  );
}
