"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import {
  APEX_CONTACT,
  ENGINE_BENEFITS,
  INDUSTRY_SECTORS,
  PRODUCT_CATEGORIES,
} from "../../data/apexData";
import { PRODUCT_VISUALS } from "../../data/visualAssets";
import {
  validateContactInquiry,
  type ContactInquiryInput,
} from "../../utils/apexLogic";

gsap.registerPlugin(ScrollTrigger);

const ASSET = "/assets/images/";
const menuLinks = [
  ["01", "Home", "#hero"],
  ["02", "Products", "#products"],
  ["03", "Technology", "#technology"],
  ["04", "Industries", "#industries"],
  ["05", "Our story", "#about"],
  ["06", "Contact", "#contact"],
] as const;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

function Eyebrow({
  children,
  number,
}: {
  children: React.ReactNode;
  number?: string;
}) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-mark" />
      {number && <span>{number} / </span>}
      {children}
    </p>
  );
}

function Action({
  href,
  children,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <Link className={`action ${outline ? "action-outline" : ""}`} href={href}>
      <span>{children}</span>
      <ArrowUpRight size={18} strokeWidth={1.6} />
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const trigger = triggerRef.current;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = [
        ...menuRef.current.querySelectorAll<HTMLElement>("a, button"),
      ];
      const first = focusable[0],
        last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      removeEventListener("keydown", onKey);
      (previous ?? trigger)?.focus();
    };
  }, [open]);
  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Link href="/#hero" className="brand" aria-label="Apex Lubricants home">
          <span className="brand-symbol">A</span>
          <span>
            APEX<span className="brand-sub">LUBRICANTS</span>
          </span>
        </Link>
        <nav className="header-links" aria-label="Primary">
          <Link href="/#products">Products</Link>
          <Link href="/#technology">Technology</Link>
          <Link href="/#about">Our story</Link>
        </nav>
        <div className="header-actions">
          <Link className="header-enquire" href="/#contact">
            Let&apos;s talk <ArrowUpRight size={16} />
          </Link>
          <button
            ref={triggerRef}
            className="menu-trigger"
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
          >
            <span>Menu</span>
            <MenuIcon size={22} strokeWidth={1.5} />
          </button>
        </div>
      </header>
      <div
        ref={menuRef}
        className={`menu-overlay ${open ? "menu-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        aria-hidden={!open}
      >
        <div className="menu-top">
          <span>APEX / NAVIGATION</span>
          <button
            onClick={() => setOpen(false)}
            type="button"
            aria-label="Close navigation"
          >
            Close <X size={20} />
          </button>
        </div>
        <div className="menu-body">
          <div className="menu-list">
            {menuLinks.map(([no, label, href], i) => (
              <Link
                href={href}
                key={label}
                onClick={() => setOpen(false)}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                tabIndex={open ? 0 : -1}
              >
                <small>{no}</small>
                <span>{label}</span>
                <ArrowUpRight size={26} />
              </Link>
            ))}
          </div>
          <div className="menu-visual" aria-hidden="true">
            <Image
              src={
                ASSET +
                (hovered < 2
                  ? "1.png"
                  : hovered < 4
                    ? "industry_automotive_performance_1795415831855.jpg"
                    : "manufacturing_blending_plant_1795415831959.jpg")
              }
              alt=""
              fill
              sizes="(max-width: 800px) 1px, 35vw"
            />
          </div>
        </div>
        {/* <div className="menu-bottom">
          <span>ENGINEERED TO MOVE</span>
          <a href={`mailto:${APEX_CONTACT.email}`} tabIndex={open ? 0 : -1}>
            {APEX_CONTACT.email}
          </a>
        </div> */}
      </div>
    </>
  );
}

function Hero({ reduced }: { reduced: boolean }) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!section.current || reduced) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-rule", {
          scaleX: 0,
          transformOrigin: "left",
          duration: 0.7,
        })
        .from(
          ".hero-line span",
          { yPercent: 110, duration: 0.8, stagger: 0.12 },
          "-=.3",
        )
        .from(
          ".hero-image",
          {
            clipPath: "inset(0 100% 0 0)",
            duration: 1.1,
            ease: "power4.inOut",
          },
          "-=.75",
        )
        .from(
          ".hero-meta, .hero-copy, .hero-bottom",
          { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 },
          "-=.45",
        );
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
        .to(".hero-headline", { yPercent: -18, opacity: 0.05, ease: "none" }, 0)
        .to(".hero-image img", { scale: 1.18, yPercent: 9, ease: "none" }, 0)
        .to(".hero-index", { yPercent: 140, ease: "none" }, 0);
    }, section);
    return () => ctx.revert();
  }, [reduced]);
  return (
    <section className="hero" id="hero" ref={section}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-top">
        <Eyebrow>Lubricant technology / UAE</Eyebrow>
        <span className="hero-meta">AUTOMOTIVE — INDUSTRIAL — MARINE</span>
      </div>
      <div className="hero-rule" />
      <div className="hero-content">
        <div className="hero-headline">
          <p className="hero-kicker">APEX LUBRICANTS</p>
          <h1>
            <span className="hero-line">
              <span>ENGINEERED</span>
            </span>
            <span className="hero-line hero-line-second">
              <span>
                TO <em>MOVE.</em>
              </span>
            </span>
          </h1>
          <p className="hero-copy">
            Lubrication for the machines that keep the world in motion.
          </p>
          <div className="hero-buttons">
            <Action href="#products">Explore the range</Action>
            <a className="text-link" href="#about">
              Discover Apex <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src={ASSET + "1.png"}
            alt="Apex engine oil range"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 52vw"
          />
          <div className="hero-image-label">
            <span>01 / ENGINE OILS</span>
            <span>FORMULATED FOR THE ROAD AHEAD</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <span>
          SCROLL TO EXPLORE <ArrowDown size={15} />
        </span>
        <span>PRECISION IN EVERY DROP</span>
        <strong className="hero-index">01 — 06</strong>
      </div>
    </section>
  );
}

function BrandStatement({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const words =
    "From daily journeys to demanding industrial duty, every application deserves the right protection.".split(
      " ",
    );
  useEffect(() => {
    if (!ref.current || reduced) return;
    const ctx = gsap.context(() => {
      gsap.to(".statement-word", {
        color: "var(--color-foreground)",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
          end: "bottom 45%",
          scrub: true,
        },
      });
      gsap.fromTo(
        ".statement-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 75%",
            end: "bottom 45%",
            scrub: true,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  return (
    <section className="statement section-shell" ref={ref} id="about">
      <div className="statement-header">
        <Eyebrow number="01">The Apex approach</Eyebrow>
        <span>FORMULATED FOR THE REAL WORLD</span>
      </div>
      <p className="statement-text">
        {words.map((word, i) => (
          <span
            className={`statement-word ${i === 11 || i === 12 ? "statement-accent" : ""}`}
            key={i}
          >
            {word}{" "}
          </span>
        ))}
      </p>
      <div className="statement-line" />
      <div className="statement-foot">
        <p>
          Apex Lubricants Factory LLC brings automotive and industrial lubricant
          ranges together for varied operating demands.
        </p>
        <Action href="/about" outline>
          Meet Apex
        </Action>
      </div>
    </section>
  );
}

function ProductShowcase({
  reduced,
  requestQuote,
}: {
  reduced: boolean;
  requestQuote: (title: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const featured = PRODUCT_CATEGORIES.slice(0, 5);
  useEffect(() => {
    if (!ref.current || reduced || matchMedia("(max-width: 800px)").matches)
      return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: "+=300%",
        pin: ".showcase-pin",
        pinSpacing: false,
        onUpdate: (self) =>
          setActive(Math.min(4, Math.floor(self.progress * 5))),
      });
      gsap.fromTo(
        ".showcase-orbit",
        { rotate: -12 },
        {
          rotate: 20,
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  const jumpTo = (i: number) => {
    setActive(i);
    if (ref.current && innerWidth > 800 && !reduced) {
      const top = ref.current.getBoundingClientRect().top + scrollY;
      scrollTo({
        top: top + ((ref.current.offsetHeight - innerHeight) * i) / 5 + 2,
        behavior: "smooth",
      });
    }
  };
  const item = featured[active];
  return (
    <section id="products" ref={ref} className="showcase">
      <div className="showcase-pin section-shell">
        <div className="showcase-top">
          <Eyebrow number="02">The product spectrum</Eyebrow>
          <span>SELECTED LUBRICANT FAMILIES</span>
        </div>
        <div className="showcase-layout">
          <div className="showcase-copy">
            <span className="large-index">
              0{active + 1}
              <small> / 0{featured.length}</small>
            </span>
            <div className="showcase-title-wrap" key={item.id}>
              <p className="overline">{item.technicalLabel}</p>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <div className="showcase-spec">
                <span>APPLICATIONS</span>
                <span>{item.applications.slice(0, 2).join(" / ")}</span>
              </div>
              <div className="showcase-actions">
                <Action href={`/products/${item.id}`}>
                  Explore product family
                </Action>
                <button
                  className="underlink"
                  onClick={() => requestQuote(item.title)}
                >
                  Enquire about this range <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
          <div className="showcase-visual">
            <div className="showcase-orbit" />
            {featured.map((product, i) => (
              <div
                className={`showcase-image ${i === active ? "active" : ""}`}
                key={product.id}
              >
                <Image
                  src={PRODUCT_VISUALS[i].src}
                  alt={PRODUCT_VISUALS[i].alt}
                  fill
                  sizes="(max-width: 800px) 90vw, 48vw"
                />
              </div>
            ))}
            <span className="visual-caption">
              {active === 2
                ? "ILLUSTRATIVE ENGINE VISUAL"
                : "APEX / PRODUCT SERIES"}
            </span>
          </div>
        </div>
        <div className="showcase-navigation">
          <div
            className="showcase-tabs"
            role="tablist"
            aria-label="Product families"
          >
            {featured.map((product, i) => (
              <button
                role="tab"
                aria-selected={i === active}
                className={i === active ? "active" : ""}
                onClick={() => jumpTo(i)}
                key={product.id}
              >
                <span>0{i + 1}</span>
                <span>{product.shortTitle}</span>
              </button>
            ))}
          </div>
          <div className="showcase-arrows">
            <button
              aria-label="Previous product"
              onClick={() => jumpTo((active + 4) % 5)}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              aria-label="Next product"
              onClick={() => jumpTo((active + 1) % 5)}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Technology({ reduced }: { reduced: boolean }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".technology-photo img",
        { scale: 1.18 },
        {
          scale: 1,
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  return (
    <section id="technology" className="technology section-shell" ref={ref}>
      <div className="section-heading">
        <Eyebrow number="03">Inside the performance</Eyebrow>
        <h2>
          Protection
          <br />
          <em>in motion.</em>
        </h2>
        <p>
          Explore the lubrication principles behind the range. Illustration and
          descriptions are educational; confirm the exact formulation for your
          selected product with our team.
        </p>
      </div>
      <div className="technology-layout">
        <div className="technology-photo">
          <Image
            src={ASSET + "industry_automotive_performance_1795415831855.jpg"}
            alt="Illustrative automotive engine assembly"
            fill
            sizes="(max-width: 800px) 100vw, 60vw"
          />
          <span className="photo-note">ILLUSTRATIVE ENGINE VISUAL / 01—03</span>
          {ENGINE_BENEFITS.map((benefit, i) => (
            <button
              key={benefit.id}
              className={`hotspot hotspot-${i + 1} ${active === i ? "active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Explore ${benefit.title}`}
              aria-pressed={active === i}
            >
              <span>{benefit.step}</span>
            </button>
          ))}
        </div>
        <div className="technology-detail">
          <span className="detail-count">
            0{active + 1} / 0{ENGINE_BENEFITS.length}
          </span>
          <div className="detail-rule" />
          <h3 key={ENGINE_BENEFITS[active].id}>
            {ENGINE_BENEFITS[active].title}
          </h3>
          <p>{ENGINE_BENEFITS[active].summary}</p>
          <div className="technology-select">
            {ENGINE_BENEFITS.map((b, i) => (
              <button
                key={b.id}
                className={active === i ? "active" : ""}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
              >
                <span>{b.step}</span>
                {b.title}
                <ArrowUpRight size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RangeExplorer() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string>("all");
  const matches = PRODUCT_CATEGORIES.filter(
    (p) =>
      (selected === "all" || p.id === selected) &&
      [p.title, p.description, ...p.applications, ...p.viscosityGrades]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <section id="range" className="range section-shell">
      <div className="range-intro">
        <Eyebrow number="04">Find your range</Eyebrow>
        <h2>
          Made for
          <br />
          <em>your application.</em>
        </h2>
        <p>
          Browse by category or search an application or viscosity grade.
          Product selection should always be checked against equipment
          requirements.
        </p>
      </div>
      <div className="range-controls">
        <label htmlFor="range-search">SEARCH THE RANGE</label>
        <input
          id="range-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try hydraulic, 15W-40, bearings..."
        />
        <div className="range-filters">
          <button
            className={selected === "all" ? "active" : ""}
            onClick={() => setSelected("all")}
          >
            All ranges
          </button>
          {PRODUCT_CATEGORIES.map((p) => (
            <button
              key={p.id}
              className={selected === p.id ? "active" : ""}
              onClick={() => setSelected(p.id)}
            >
              {p.shortTitle}
            </button>
          ))}
        </div>
      </div>
      <div className="range-results" aria-live="polite">
        {matches.length ? (
          matches.map((p) => (
            <Link href={`/products/${p.id}`} className="range-row" key={p.id}>
              <span>{p.index}</span>
              <strong>{p.title}</strong>
              <small>{p.applications[0]}</small>
              <ArrowUpRight size={22} />
            </Link>
          ))
        ) : (
          <p className="empty-result">
            No matching range. Try a broader term or contact the Apex team for
            guidance.
          </p>
        )}
      </div>
    </section>
  );
}

function Manufacturing({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const stages = [
    {
      title: "Formulation",
      copy: "Lubricant ranges for automotive, commercial and industrial applications begin with the right base oils and additive chemistry.",
    },
    {
      title: "Blending",
      copy: "The company operates from its Ajman factory, with a product range that spans engine oils, hydraulic fluids, gear oils and greases.",
    },
    {
      title: "Supply",
      copy: "Our Dubai office and Ajman factory connect product enquiries with the appropriate Apex range and supply discussion.",
    },
  ];
  useEffect(() => {
    if (!ref.current || reduced || matchMedia("(max-width: 800px)").matches)
      return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: "+=160%",
        pin: ".manufacturing-pin",
        pinSpacing: false,
        onUpdate: (self) =>
          setActive(Math.min(2, Math.floor(self.progress * 3))),
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  return (
    <section id="manufacturing" className="manufacturing" ref={ref}>
      <div className="manufacturing-pin">
        <div className="manufacturing-image">
          <Image
            src={ASSET + "manufacturing_blending_plant_1795415831959.jpg"}
            alt="Illustrative industrial blending equipment"
            fill
            sizes="(max-width: 800px) 100vw, 55vw"
          />
          <span>INDUSTRIAL CAPABILITY / UAE</span>
        </div>
        <div className="manufacturing-copy">
          <Eyebrow number="05">Behind every drop</Eyebrow>
          <span className="manufacturing-number">
            0{active + 1}
            <small> / 03</small>
          </span>
          <h2 key={stages[active].title}>{stages[active].title}</h2>
          <p>{stages[active].copy}</p>
          <div className="stage-tabs">
            {stages.map((s, i) => (
              <button
                key={s.title}
                className={i === active ? "active" : ""}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                <span>0{i + 1}</span>
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const [active, setActive] = useState(0);
  const sectors = INDUSTRY_SECTORS.slice(0, 5);
  return (
    <section id="industries" className="industries section-shell">
      <div className="section-heading compact">
        <Eyebrow number="06">Where Apex works</Eyebrow>
        <h2>
          Built for
          <br />
          <em>every environment.</em>
        </h2>
      </div>
      <div className="industries-layout">
        <div className="industries-list">
          {sectors.map((sector, i) => (
            <button
              key={sector.id}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={i === active ? "active" : ""}
              aria-pressed={i === active}
            >
              <span>0{i + 1}</span>
              <strong>{sector.name}</strong>
              <ArrowUpRight size={21} />
            </button>
          ))}
        </div>
        <div className="industries-visual">
          <div className="industries-image" key={sectors[active].id}>
            <Image
              src={sectors[active].imageUrl}
              alt={sectors[active].imageAlt}
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
            />
          </div>
          <div className="industries-caption">
            <p>{sectors[active].subtitle}</p>
            <span>
              {sectors[active].recommendedLines.slice(0, 2).join(" / ")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact({ selected }: { selected: string | null }) {
  const [form, setForm] = useState<ContactInquiryInput>({
    name: "",
    email: "",
    company: "",
    category: selected ?? PRODUCT_CATEGORIES[0].title,
    message: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactInquiryInput, string>>
  >({});
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateContactInquiry(form);
    setErrors(result.errors);
    if (!result.valid) return;
    const subject = encodeURIComponent(
      `Apex product enquiry — ${form.category}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "Not provided"}\nProduct range: ${form.category}\n\n${form.message}`,
    );
    window.location.href = `mailto:${APEX_CONTACT.email}?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact" className="contact section-shell">
      <div className="contact-intro">
        <Eyebrow>Let&apos;s move forward</Eyebrow>
        <h2>
          Start a<br />
          <em>conversation.</em>
        </h2>
        <p>
          Tell us about the application, grade or supply requirement. Your email
          app will open with the details prepared for the Apex team.
        </p>
        <a href={`mailto:${APEX_CONTACT.email}`}>
          {APEX_CONTACT.email} <ArrowUpRight size={20} />
        </a>
        <a href={`tel:${APEX_CONTACT.phone}`}>
          {APEX_CONTACT.phone} <ArrowUpRight size={20} />
        </a>
        <span className="contact-address">{APEX_CONTACT.dubaiOffice}</span>
      </div>
      <form onSubmit={submit} noValidate className="contact-form">
        <div className="form-heading">
          <span>PRODUCT / BUSINESS ENQUIRY</span>
          <span>01 — 05</span>
        </div>
        <div className="form-grid">
          <label>
            Full name *
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              autoComplete="name"
              aria-invalid={!!errors.name}
            />
            {errors.name && <small>{errors.name}</small>}
          </label>
          <label>
            Email address *
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoComplete="email"
              aria-invalid={!!errors.email}
            />
            {errors.email && <small>{errors.email}</small>}
          </label>
        </div>
        <label>
          Company / fleet
          <input
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            autoComplete="organization"
          />
        </label>
        <label>
          Product family
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {PRODUCT_CATEGORIES.map((p) => (
              <option key={p.id}>{p.title}</option>
            ))}
          </select>
        </label>
        <label>
          How can we help? *
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            aria-invalid={!!errors.message}
          />
          {errors.message && <small>{errors.message}</small>}
        </label>
        <button type="submit" className="action">
          <span>Prepare enquiry email</span>
          <ArrowUpRight size={18} />
        </button>
      </form>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer section-shell">
      <div className="footer-top">
        <Eyebrow>APEX LUBRICANTS / UAE</Eyebrow>
        <Link href="/#hero" className="back-top">
          Back to top ↑
        </Link>
      </div>
      <div className="footer-wordmark" aria-label="Apex Lubricants">
        APEX<span>®</span>
      </div>
      <div className="footer-bottom">
        <p>ENGINEERED TO MOVE.</p>
        <nav aria-label="Footer">
          <Link href="/products">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/#technology">Technology</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <p>© {APEX_CONTACT.legalName}</p>
      </div>
    </footer>
  );
}

export function ApexExperience() {
  const reduced = useReducedMotion();
  const [quoteProduct, setQuoteProduct] = useState<string | null>(null);
  const requestQuote = (title: string) => {
    setQuoteProduct(title);
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  };
  return (
    <>
      <SiteHeader />
      <main>
        <Hero reduced={reduced} />
        <BrandStatement reduced={reduced} />
        <ProductShowcase reduced={reduced} requestQuote={requestQuote} />
        <Technology reduced={reduced} />
        <RangeExplorer />
        <Manufacturing reduced={reduced} />
        <Industries />
        <Contact key={quoteProduct ?? "default"} selected={quoteProduct} />
      </main>
      <Footer />
    </>
  );
}
