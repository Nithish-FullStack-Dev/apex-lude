import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  HoverAnimation,
  ImageReveal,
  ScrollReveal,
  TextReveal,
} from "./motion/Motion";

export const shell =
  "mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14 2xl:px-20";

export const section = "py-20 md:py-28 xl:py-36";

export const eyebrow =
  "text-label font-bold uppercase tracking-[0.22em] text-primary";

export const heading =
  "font-heading text-heading-h2 font-semibold leading-[1.08] tracking-[-0.055em]";

export const button =
  "group inline-flex min-h-12 items-center justify-between gap-8 border border-primary bg-primary px-5 py-3 text-button font-bold uppercase tracking-[0.14em] text-background transition-colors duration-300 hover:bg-transparent hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export function Action({
  href,
  children,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <HoverAnimation>
      <Link
        href={href}
        className={`${button} ${
          outline
            ? "bg-transparent text-primary hover:bg-primary hover:text-background"
            : ""
        }`}
      >
        {children}

        <ArrowUpRight
          size={17}
          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </Link>
    </HoverAnimation>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className={`${eyebrow} flex items-center gap-3`}>
      <span className="h-1.5 w-1.5 rotate-45 bg-primary" />
      {children}
    </p>
  );
}

export function PageHero({
  label,
  title,
  accent,
  description,
  image,
}: {
  label: string;
  title: string;
  accent?: string;
  description: string;
  image?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[70svh] flex-col justify-center overflow-hidden border-b border-line pt-36 pb-20 md:min-h-[78svh] md:pt-48 md:pb-28">
      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 w-full opacity-20 md:w-1/2 md:opacity-40">
          <ImageReveal
            src={image}
            alt=""
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            immediate
            className="h-full w-full"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-background/20" />
        </div>
      )}

      <ScrollReveal className={shell} stagger={0.18}>
        <div data-reveal>
          <Label>{label}</Label>
        </div>

        <h1 className="mt-8 max-w-5xl font-heading text-heading-h1-page leading-[1.04] font-semibold tracking-[-0.075em]">
          <TextReveal text={title} immediate className="block" />

          {accent && (
            <TextReveal
              text={accent}
              immediate
              delay={0.12}
              className="block text-primary"
            />
          )}
        </h1>

        <p
          data-reveal
          className="mt-8 max-w-xl text-description leading-8 text-muted"
        >
          {description}
        </p>
      </ScrollReveal>

      <div
        className={`${shell} mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-5 text-label-compact font-bold uppercase tracking-[0.2em] text-muted`}
      >
        <span>UAE / Automotive / Industrial</span>

        <span className="text-primary">Explore below ↓</span>
      </div>
    </section>
  );
}

export function ImagePanel({
  src,
  alt,
  className = "",
  priority = false,
  direction = "right",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  direction?: "left" | "right";
}) {
  return (
    <ImageReveal
      src={src}
      alt={alt}
      className={className}
      priority={priority}
      direction={direction}
      imageClassName="group-hover:scale-105"
    />
  );
}

export function EnquiryBand({
  title = "Have a specific requirement?",
  text = "Tell us about the application, grade or supply volume and our team can help you identify the relevant range.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-background py-16 md:py-20">
      <ScrollReveal
        className={`${shell} grid gap-8 md:grid-cols-[1fr_auto] md:items-end`}
      >
        <div>
          <p
            data-reveal
            className="text-label font-bold uppercase tracking-[0.2em] text-foreground"
          >
            Start a conversation
          </p>

          <h2
            data-reveal
            className="mt-5 max-w-3xl font-heading text-heading-h2-banner font-semibold tracking-[-0.055em] text-primary"
          >
            {title}
          </h2>

          <p
            data-reveal
            className="mt-5 max-w-xl text-description leading-7 text-foreground"
          >
            {text}
          </p>
        </div>

        <Link
          data-reveal
          href="/contact"
          className="inline-flex w-fit justify-self-start min-h-10 items-center gap-4 border border-primary px-4 py-2 text-button font-bold uppercase tracking-widest text-primary transition-colors hover:bg-primary hover:text-background md:min-h-12 md:gap-8 md:px-5 md:py-3 md:text-button-large"
        >
          Make an enquiry
          <ArrowUpRight size={18} />
        </Link>
      </ScrollReveal>
    </section>
  );
}
