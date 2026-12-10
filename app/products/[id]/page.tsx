import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../../data/apexData";
import { PRODUCT_VISUALS } from "../../data/visualAssets";
import {
  ImageReveal,
  StaggerReveal,
  TextReveal,
} from "../../components/motion/Motion";
import {
  Action,
  EnquiryBand,
  Label,
  heading,
  section,
  shell,
} from "../../components/ui";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const product = PRODUCT_CATEGORIES.find((item) => item.id === id);

  return {
    title: product?.title ?? "Product range",
    description: product?.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const index = PRODUCT_CATEGORIES.findIndex((item) => item.id === id);

  if (index < 0) notFound();

  const product = PRODUCT_CATEGORIES[index];
  const visual = PRODUCT_VISUALS[index];

  const related = PRODUCT_CATEGORIES.filter((item) => item.id !== id).slice(
    0,
    3,
  );

  return (
    <main>
      <section
        className={`${shell} grid gap-12 pt-36 pb-20 md:pt-44 md:pb-28 lg:grid-cols-2 lg:items-center lg:gap-16`}
      >
        <div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-button-large uppercase tracking-widest text-muted hover:text-primary"
          >
            <ArrowLeft size={16} />
            All ranges
          </Link>

          <div className="mt-14">
            <Label>Product family / {product.index}</Label>
          </div>

          <h1 className="mt-7 font-heading text-heading-h1-product leading-[1.03] font-semibold tracking-[-0.065em]">
            <TextReveal text={product.title} immediate />
          </h1>

          <p className="mt-7 max-w-xl text-description leading-8 text-muted">
            {product.description}
          </p>

          <p className="mt-5 text-label-small uppercase tracking-widest text-primary">
            {product.technicalLabel}
          </p>

          <div className="mt-9">
            <Action
              href={`/contact?product=${encodeURIComponent(product.title)}`}
            >
              Enquire about this range
            </Action>
          </div>
        </div>

        <ImageReveal
          src={visual.src}
          alt={visual.alt}
          priority
          immediate
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="min-h-[360px] sm:min-h-[500px] lg:min-h-[650px]"
        />
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div
          className={`${shell} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}
        >
          <div>
            <Label>Range information</Label>

            <h2 className={`${heading} mt-6`}>
              Purpose built for{" "}
              <span className="text-primary">application.</span>
            </h2>
          </div>

          <StaggerReveal className="grid gap-8 sm:grid-cols-2" stagger={0.13}>
            <div data-reveal>
              <FactList
                title="Available grades / types"
                items={product.viscosityGrades}
              />
            </div>

            <div data-reveal>
              <FactList title="Applications" items={product.applications} />
            </div>

            <div data-reveal>
              <FactList
                title="Range specifications"
                items={product.specifications}
              />
            </div>

            <p
              data-reveal
              className="border-t border-line pt-6 text-description leading-7 text-muted"
            >
              This page describes a product family. Confirm the exact
              formulation, approvals, technical data and packaging with the Apex
              team before purchase or use.
            </p>
          </StaggerReveal>
        </div>
      </section>

      <section className={`${shell} ${section}`}>
        <Label>Keep exploring</Label>

        <h2 className={`${heading} mt-6 mb-12`}>Related ranges.</h2>

        {related.map((item) => (
          <Link
            key={item.id}
            href={`/products/${item.id}`}
            className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 border-t border-line py-5 sm:grid-cols-[4rem_1fr_auto]"
          >
            <span className="text-label-small text-primary">{item.index}</span>

            <strong className="font-heading text-subheading-related font-medium transition-colors group-hover:text-primary">
              {item.title}
            </strong>

            <ArrowUpRight size={20} className="text-primary" />
          </Link>
        ))}
      </section>

      <EnquiryBand title="Discuss this range with our team." />
    </main>
  );
}

function FactList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-t border-line pt-6">
      <h3 className="text-label font-bold uppercase tracking-widest text-primary">
        {title}
      </h3>

      <ul className="mt-5">
        {items.map((item) => (
          <li
            key={item}
            className="border-b border-line py-3 text-description leading-7"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
