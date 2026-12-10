import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { APEX_CONTACT, PRODUCT_CATEGORIES } from "../data/apexData";
import { shell } from "./ui";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-line bg-background pt-16 pb-7">
      <div
        className={`${shell} grid gap-12 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1.4fr]`}
      >
        <div>
          <Image
            src="/assets/images/logo.jpg"
            alt="Apex Lubricants"
            width={180}
            height={60}
            className="h-10 w-auto object-contain md:h-14"
            priority
          />
          <p className="mt-5 max-w-sm text-description leading-7 text-muted">
            Automotive and industrial lubricant ranges from Apex Lubricants
            Factory LLC, UAE.
          </p>
          <a
            href={`mailto:${APEX_CONTACT.email}`}
            className="group mt-6 inline-flex items-center gap-2 border-b border-primary pb-2 text-description text-primary"
          >
            {APEX_CONTACT.email}
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
        <div>
          <h2 className="mb-5 text-label-footer font-bold uppercase tracking-widest text-primary">
            Navigate
          </h2>
          <nav
            aria-label="Footer navigation"
            className="grid gap-3 text-footer-link text-muted"
          >
            {[
              ["About", "/about"],
              ["Industries", "/industries"],
              ["Manufacturing", "/manufacturing"],
              ["Quality", "/quality"],
              ["Partners", "/partners"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-primary"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="mb-5 text-label-footer font-bold uppercase tracking-widest text-primary">
            Product ranges
          </h2>
          <nav
            aria-label="Product ranges"
            className="grid gap-3 text-footer-link text-muted"
          >
            {PRODUCT_CATEGORIES.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-primary"
              >
                {p.title}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="mb-5 text-label-footer font-bold uppercase tracking-widest text-primary">
            Get in touch
          </h2>
          <p className="text-description leading-7 text-muted">
            Dubai office
            <br />
            {APEX_CONTACT.dubaiOffice}
          </p>
          <p className="mt-5 text-description leading-7 text-muted">
            Ajman factory
            <br />
            {APEX_CONTACT.ajmanFactory}
          </p>
          <a
            href={`tel:${APEX_CONTACT.phone}`}
            className="mt-5 block text-description text-primary"
          >
            {APEX_CONTACT.phone}
          </a>
          <a
            href={`https://wa.me/${APEX_CONTACT.whatsapp.replace(/\D/g, "")}`}
            className="mt-2 block text-footer-link text-muted hover:text-primary"
          >
            WhatsApp {APEX_CONTACT.whatsapp}
          </a>
        </div>
      </div>
      <div
        className={`${shell} mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-caption uppercase tracking-widest text-muted`}
      >
        <span>© 2026 {APEX_CONTACT.legalName}</span>
        <Link href="#top" className="hover:text-primary">
          Back to top ↑
        </Link>
      </div>
    </footer>
  );
}
