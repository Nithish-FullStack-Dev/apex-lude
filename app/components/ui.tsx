import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const shell =
  "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16";
export const heading =
  "font-display text-[clamp(2.2rem,4vw,4.5rem)] font-bold leading-[1.08] tracking-[-.045em] text-page-primary";
export const section = "md:py-12 py-8";
export const eyebrow =
  "font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-apex-accent-accessible dark:text-apex-accent";
export const button =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-apex-accent px-6 py-3 font-display text-sm font-bold text-apex-obsidian shadow-lg shadow-apex-accent/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffa447] focus-visible:outline-2";

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className={eyebrow}>
      <span className="mr-2 inline-block h-px w-5 bg-current align-middle" />
      {children}
    </p>
  );
}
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
    <Link
      href={href}
      className={
        outline
          ? "inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[var(--apex-divider)] bg-[var(--glass-subtle)] px-6 py-3 text-sm font-bold text-foreground transition hover:border-apex-accent hover:text-apex-accent-accessible dark:hover:text-apex-accent"
          : button
      }
    >
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
export function ImagePanel({
  src,
  alt,
  className = "",
  priority = false,
  contain = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  contain?: boolean;
}) {
  return (
    <div
      className={
        "apex-glass-surface apex-glass-image-frame relative overflow-hidden rounded-3xl p-2.5 " +
        className
      }
    >
      <div
        className={
          "relative h-full min-h-[220px] overflow-hidden rounded-[1.2rem] " +
          (contain ? "bg-white/60 dark:bg-black/20" : "")
        }
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className={contain ? "object-contain" : "object-cover"}
        />
      </div>
    </div>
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
    <section className="relative isolate flex min-h-[500px] items-center overflow-hidden pt-32 pb-20 text-white md:min-h-[620px]">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-apex-obsidian/90 via-apex-obsidian/70 to-apex-obsidian/40" />
        </>
      )}
      {!image && <div className="absolute inset-0 -z-10 bg-apex-graphite" />}
      <div className={shell}>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-apex-accent">
          {label}
        </p>
        <h1 className="mt-7 max-w-5xl break-words font-display text-[clamp(2.5rem,7vw,7rem)] font-extrabold leading-[.98] uppercase tracking-[-.045em]">
          {title} {accent && <span className="text-apex-accent">{accent}</span>}
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85">
          {description}
        </p>
      </div>
    </section>
  );
}
export function EnquiryBand({
  title = "Let's find the right lubricant.",
  text = "Tell us about your equipment, application and product requirements.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className={shell + " py-12 md:py-20"}>
      <div className="apex-glass-surface apex-glass-orange grid gap-8 rounded-3xl p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
        <div>
          <Label>Business enquiries</Label>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,4rem)] font-bold leading-tight">
            {title}
          </h2>
          <p className="mt-3 text-secondary">{text}</p>
        </div>
        <Action href="/contact">Enquire now</Action>
      </div>
    </section>
  );
}
