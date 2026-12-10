import type { Metadata } from "next";
import { Suspense } from "react";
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

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;

  const product = PRODUCT_CATEGORIES.find((item) => item.id === id);

  return {
    title: product?.title ?? "Product range",
    description: product?.description,
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <main>
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetailContent params={params} />
      </Suspense>

      <EnquiryBand title="Discuss this range with our team." />
    </main>
  );
}

async function ProductDetailContent({ params }: ProductPageProps) {
  const { id } = await params;

  const index = PRODUCT_CATEGORIES.findIndex((item) => item.id === id);

  if (index < 0) {
    notFound();
  }

  const product = PRODUCT_CATEGORIES[index];
  const visual = PRODUCT_VISUALS[index];

  const related = PRODUCT_CATEGORIES.filter((item) => item.id !== id).slice(
    0,
    3,
  );

  return (
    <>
      <section
        className={`${shell} grid gap-12 pt-36 pb-20 md:pt-44 md:pb-28 lg:grid-cols-2 lg:items-center lg:gap-16`}
      >
        <div className="min-w-0">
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
        <div className={shell}>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="min-w-0">
              <Label>Range information</Label>

              <h2 className={`${heading} mt-6`}>
                Purpose built for{" "}
                <span className="text-primary">application.</span>
              </h2>
            </div>

            <StaggerReveal
              className="grid min-w-0 gap-8 sm:grid-cols-2"
              stagger={0.13}
            >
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
                formulation, approvals, technical data and packaging with the
                Apex team before purchase or use.
              </p>
            </StaggerReveal>
          </div>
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
    </>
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

function ProductDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product details"
      className="motion-safe:animate-pulse"
    >
      <section
        className={`${shell} grid gap-12 pt-36 pb-20 md:pt-44 md:pb-28 lg:grid-cols-2 lg:items-center lg:gap-16`}
      >
        <div className="min-w-0">
          <div className="h-5 w-32 rounded-sm bg-current opacity-10" />

          <div className="mt-14 h-4 w-44 rounded-sm bg-primary/20" />

          <div className="mt-7 space-y-4">
            <div className="h-14 w-full rounded-sm bg-current opacity-10 md:h-20" />
            <div className="h-14 w-3/4 rounded-sm bg-current opacity-10 md:h-20" />
          </div>

          <div className="mt-7 max-w-xl space-y-3">
            <div className="h-4 w-full rounded-sm bg-current opacity-10" />
            <div className="h-4 w-full rounded-sm bg-current opacity-10" />
            <div className="h-4 w-4/5 rounded-sm bg-current opacity-10" />
          </div>

          <div className="mt-5 h-4 w-40 rounded-sm bg-primary/20" />

          <div className="mt-9 h-14 w-60 max-w-full rounded-sm bg-primary/20" />
        </div>

        <div className="min-h-[360px] w-full bg-current opacity-10 sm:min-h-[500px] lg:min-h-[650px]" />
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className={shell}>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <div className="h-4 w-36 rounded-sm bg-primary/20" />

              <div className="mt-6 space-y-4">
                <div className="h-12 w-full rounded-sm bg-current opacity-10" />
                <div className="h-12 w-3/4 rounded-sm bg-current opacity-10" />
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="space-y-4 border-t border-line pt-6"
                >
                  <div className="h-4 w-3/4 rounded-sm bg-primary/20" />
                  <div className="h-5 w-full rounded-sm bg-current opacity-10" />
                  <div className="h-5 w-full rounded-sm bg-current opacity-10" />
                  <div className="h-5 w-4/5 rounded-sm bg-current opacity-10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${shell} ${section}`}>
        <div className="h-4 w-32 rounded-sm bg-primary/20" />

        <div className="mt-6 mb-12 h-12 w-72 max-w-full rounded-sm bg-current opacity-10" />

        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-6 border-t border-line py-5"
          >
            <div className="h-5 w-8 rounded-sm bg-primary/20" />
            <div className="h-8 w-1/2 rounded-sm bg-current opacity-10" />
          </div>
        ))}
      </section>

      <span className="sr-only">Loading product details...</span>
    </div>
  );
}
