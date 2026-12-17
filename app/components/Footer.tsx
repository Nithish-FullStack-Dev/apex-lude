import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../data/apexData";
import { shell } from "./ui";

export function Footer() {
  return (
    <footer className="apex-glass-surface apex-glass-footer relative mx-3 mb-3 rounded-3xl text-page-primary sm:mx-5">
      <div className="mx-auto max-w-[1400px] px-6 pt-14 md:px-10 md:pt-20">
        <div
          className={
            shell + " grid gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]"
          }
        >
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/assets/images/logo.jpg"
                alt="Apex Lube"
                width={140}
                height={47}
                className="h-16 w-auto rounded-md"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-secondary">
              Lubrication solutions for automotive and industrial applications,
              presented as part of the Apex Group family.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-apex-accent-accessible dark:text-apex-accent"
            >
              Business enquiry <ArrowUpRight size={16} />
            </Link>
          </div>
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-apex-accent-accessible dark:text-apex-accent">
              Quick links
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-5 grid gap-2 text-sm"
            >
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Products", "/products"],
                ["Applications", "/industries"],
                ["Manufacturing", "/manufacturing"],
                ["Quality", "/quality"],
                ["Partners", "/partners"],
                ["Contact Us", "/contact"],
              ].map(([name, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="text-secondary transition hover:text-apex-accent"
                >
                  {name}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-apex-accent-accessible dark:text-apex-accent">
              Product ranges
            </h2>
            <nav
              aria-label="Product categories"
              className="mt-5 grid gap-2 text-sm"
            >
              {PRODUCT_CATEGORIES.map((p) => (
                <Link
                  key={p.id}
                  href={"/products/" + p.id}
                  className="text-secondary transition hover:text-apex-accent"
                >
                  {p.title}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-apex-accent-accessible dark:text-apex-accent">
              Connect
            </h2>
            <p className="mt-5 text-sm leading-7 text-secondary">
              Tell us about a product, application or supply requirement.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              Contact form <ArrowUpRight size={16} />
            </Link>
            <a
              href="#top"
              className="mt-10 block text-sm text-secondary hover:text-apex-accent"
            >
              Back to top ↑
            </a>
          </div>
        </div>
        <div
          className={
            shell +
            " mt-14 flex flex-wrap justify-between gap-3 border-t border-line py-6 font-display text-[11px] text-muted"
          }
        >
          <span>© 2026 Apex Lube. All rights reserved.</span>
          <span>
            Designed by{" "}
            <a
              href="https://www.outrightcreators.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--apex-text-secondary)] underline decoration-[var(--apex-divider)] underline-offset-4 transition-colors duration-200 hover:text-[var(--apex-accent)]"
            >
              Outright Creators
            </a>
            .
          </span>
        </div>
      </div>
    </footer>
  );
}
