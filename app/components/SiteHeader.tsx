"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../data/apexData";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Applications" },
  { href: "/contact", label: "Contact Us" },
];
export function SiteHeader() {
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [products, setProducts] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!mobile && !products) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobile(false);
        setProducts(false);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [mobile, products]);
  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.add("theme-transition");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("apex-theme", next ? "dark" : "light");
    window.setTimeout(
      () => document.documentElement.classList.remove("theme-transition"),
      400,
    );
  };
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={
          "apex-glass-nav mx-auto flex max-w-[1440px] items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all md:px-6 " +
          (scrolled ? "apex-glass-nav-scrolled" : "")
        }
      >
        <Link
          href="/"
          aria-label="Apex Lube home"
          className="flex shrink-0 items-center gap-2"
        >
          <Image
            src="/assets/images/logo.jpg"
            alt=""
            width={132}
            height={45}
            priority
            className="h-11 w-auto rounded-md object-contain"
          />
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-8"
        >
          {nav.map((item) =>
            item.href === "/products" ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setProducts(true)}
                onMouseLeave={() => setProducts(false)}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={item.href}
                    aria-current={
                      path.startsWith(item.href) ? "page" : undefined
                    }
                    className={
                      "text-sm font-semibold transition hover:text-apex-accent-accessible dark:hover:text-apex-accent " +
                      (path.startsWith(item.href)
                        ? "text-apex-accent-accessible dark:text-apex-accent"
                        : "")
                    }
                  >
                    Products
                  </Link>
                  <button
                    type="button"
                    aria-label="Show product categories"
                    aria-expanded={products}
                    aria-controls="products-menu"
                    onClick={() => setProducts(!products)}
                    className="rounded p-1"
                  >
                    <ChevronDown size={15} />
                  </button>
                </div>
                {products && (
                  <div
                    id="products-menu"
                    className="apex-glass-menu absolute top-full left-1/2 grid w-[660px] -translate-x-1/2 grid-cols-2 gap-2 rounded-2xl p-5 shadow-xl motion-safe:animate-[fade-in_.2s_ease-out]"
                  >
                    {PRODUCT_CATEGORIES.map((p, i) => (
                      <Link
                        key={p.id}
                        href={"/products/" + p.id}
                        onClick={() => setProducts(false)}
                        className="group flex gap-3 rounded-xl p-3 transition hover:bg-apex-accent/10"
                      >
                        <Image
                          src={
                            "/assets/images/" +
                            (i < 5 ? i + 1 + ".png" : "5.png")
                          }
                          alt=""
                          width={56}
                          height={56}
                          className="h-14 w-14 rounded-lg object-cover"
                        />
                        <span>
                          <strong className="block text-sm text-foreground">
                            {p.title}
                          </strong>
                          <small className="line-clamp-2 text-xs leading-5 text-muted">
                            {p.description}
                          </small>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={path === item.href ? "page" : undefined}
                className={
                  "text-sm font-semibold transition hover:text-apex-accent-accessible dark:hover:text-apex-accent " +
                  (path === item.href
                    ? "text-apex-accent-accessible dark:text-apex-accent"
                    : "")
                }
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className="apex-glass-subtle flex h-10 w-10 items-center justify-center rounded-xl text-foreground transition hover:text-apex-accent"
          >
            <Moon size={19} className="dark:hidden" />
            <Sun size={19} className="hidden dark:block" />
          </button>
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-xl bg-apex-accent px-5 py-2.5 text-sm font-bold text-apex-obsidian transition hover:bg-[#ffa447] sm:inline-flex"
          >
            Enquire Now <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            onClick={() => setMobile(!mobile)}
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            className="apex-glass-subtle flex h-10 w-10 items-center justify-center rounded-xl lg:hidden"
          >
            {mobile ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {mobile && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="apex-glass-menu mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-[1440px] overflow-y-auto rounded-2xl p-4 lg:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobile(false)}
              aria-current={path === item.href ? "page" : undefined}
              className="block border-b border-line px-3 py-3 text-lg font-semibold last:border-0"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            {PRODUCT_CATEGORIES.map((p) => (
              <Link
                key={p.id}
                href={"/products/" + p.id}
                onClick={() => setMobile(false)}
                className="rounded-lg bg-[var(--glass-subtle)] px-3 py-2 text-sm"
              >
                {p.title}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
