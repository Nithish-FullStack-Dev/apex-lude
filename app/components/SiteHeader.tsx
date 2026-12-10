"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import gsap from "gsap";
import { PRODUCT_CATEGORIES } from "../data/apexData";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/quality", label: "Quality" },
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partners" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !menu.current) return;
      const focusable = [
        ...menu.current.querySelectorAll<HTMLElement>("a, button"),
      ];
      if (event.shiftKey && document.activeElement === focusable[0]) {
        event.preventDefault();
        focusable.at(-1)?.focus();
      }
      if (!event.shiftKey && document.activeElement === focusable.at(-1)) {
        event.preventDefault();
        focusable[0]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", onKey);
      trigger.current?.focus();
    };
  }, [open]);
  useEffect(() => {
    if (
      !open ||
      !menu.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const root = menu.current;
    const items = root.querySelectorAll("[data-menu-item]");
    if (!items.length) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    }, root);
    return () => context.revert();
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-line bg-background/95 py-3 backdrop-blur-xl" : "border-transparent bg-background/40 py-5"}`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-14 2xl:px-20">
          <Link
            href="/"
            aria-label="Apex Lubricants home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/assets/images/logo.jpg"
              alt="Apex Lubricants"
              width={180}
              height={60}
              className="h-10 w-auto object-contain md:h-14"
              priority
            />
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
          >
            {links.slice(1, 7).map((link) =>
              link.href === "/products" ? (
                <div
                  key={link.href}
                  className="group relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <Link
                    href={link.href}
                    aria-current={
                      path.startsWith(link.href) ? "page" : undefined
                    }
                    className={`relative inline-flex items-center gap-1 py-4 text-nav font-bold uppercase tracking-[0.13em] transition-colors after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-primary after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 ${path.startsWith(link.href) ? "text-primary after:scale-x-100" : "after:scale-x-0"}`}
                  >
                    Products <ChevronDown size={13} />
                  </Link>
                  <div
                    className={`absolute top-full left-0 w-[520px] border border-line bg-background p-6 shadow-2xl transition-all duration-200 ${productsOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
                  >
                    <p className="mb-4 text-nav uppercase tracking-widest text-primary">
                      Explore the range
                    </p>
                    <div className="grid grid-cols-2 gap-x-6">
                      {PRODUCT_CATEGORIES.map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.id}`}
                          className="border-t border-line py-3 text-nav transition-colors hover:text-primary"
                        >
                          {p.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={path === link.href ? "page" : undefined}
                  className={`relative py-4 text-nav font-bold uppercase tracking-[0.13em] transition-colors after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-primary after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 ${path === link.href ? "text-primary after:scale-x-100" : "after:scale-x-0"}`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          <div className="flex items-center gap-5">
            <Link
              href="/contact"
              className="hidden items-center gap-2 text-button-compact font-bold uppercase tracking-widest text-primary sm:inline-flex"
            >
              Enquire <ArrowUpRight size={16} />
            </Link>
            <button
              ref={trigger}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              aria-expanded={open}
              className="inline-flex items-center gap-2 text-button-compact font-bold uppercase tracking-widest xl:hidden"
            >
              Menu <Menu size={22} />
            </button>
          </div>
        </div>
      </header>
      <div
        ref={menu}
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-label="Navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] overflow-y-auto bg-background transition-[opacity,visibility,transform] duration-500 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-8 opacity-0"}`}
      >
        <div className="mx-auto max-w-[1600px] px-5 py-6 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between border-b border-line pb-5">
            <span className="text-label font-bold uppercase tracking-widest text-primary">
              Navigation
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="inline-flex items-center gap-2 text-button-large uppercase tracking-widest"
            >
              Close <X size={20} />
            </button>
          </div>
          <nav
            className="grid py-8 md:grid-cols-2 md:gap-x-12"
            aria-label="Mobile"
          >
            {links.map((link, i) => (
              <Link
                data-menu-item
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="group flex items-center gap-5 border-b border-line py-4"
              >
                <span className="text-label-compact text-primary">
                  0{i + 1}
                </span>
                <span className="font-heading text-nav-menu font-medium tracking-tight transition-transform group-hover:translate-x-2">
                  {link.label}
                </span>
                <ArrowUpRight size={20} className="ml-auto text-primary" />
              </Link>
            ))}
          </nav>
          <p className="text-label-small text-muted">
            Automotive · Industrial · Marine
          </p>
        </div>
      </div>
    </>
  );
}
