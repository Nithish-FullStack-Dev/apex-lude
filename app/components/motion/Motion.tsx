"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Direction = "up" | "left" | "right";
type Timing = {
  duration?: number;
  delay?: number;
  ease?: string;
  start?: string;
};

function motionAllowed() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ScrollReveal({
  children,
  className = "",
  direction = "up",
  stagger = 0.11,
  duration = 0.85,
  delay = 0,
  ease = "power3.out",
  start = "top 84%",
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  stagger?: number;
} & Timing) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !motionAllowed()) return;
    const targets = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-reveal]"),
    );
    if (!targets.length) return;
    const context = gsap.context(() => {
      const from =
        direction === "up" ? { y: 42 } : { x: direction === "left" ? -42 : 42 };
      gsap.fromTo(
        targets,
        { ...from, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start, once: true },
        },
      );
    }, root);
    return () => context.revert();
  }, [direction, stagger, duration, delay, ease, start]);
  return (
    <div ref={ref} data-motion-managed className={className}>
      {children}
    </div>
  );
}

export function FadeIn({
  children,
  className = "",
  direction = "up",
  ...timing
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
} & Timing) {
  return (
    <ScrollReveal className={className} direction={direction} {...timing}>
      <div data-reveal>{children}</div>
    </ScrollReveal>
  );
}

export function StaggerReveal({
  children,
  className = "",
  stagger = 0.12,
  ...timing
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
} & Timing) {
  return (
    <ScrollReveal className={className} stagger={stagger} {...timing}>
      {children}
    </ScrollReveal>
  );
}

export function TextReveal({
  text,
  className = "",
  mode = "words",
  immediate = false,
  duration = 0.9,
  delay = 0,
  ease = "power3.out",
  start = "top 88%",
}: {
  text: string;
  className?: string;
  mode?: "words" | "line";
  immediate?: boolean;
} & Timing) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;

    if (!root || !motionAllowed()) return;

    const targets = root.querySelectorAll<HTMLElement>("[data-word]");

    if (!targets.length) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          yPercent: 112,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration,
          delay,
          stagger: mode === "words" ? 0.055 : 0,
          ease,
          clearProps: "transform,opacity",

          onComplete: () => {
            root
              .querySelectorAll<HTMLElement>("[data-mask]")
              .forEach((mask) => {
                mask.style.overflow = "visible";
              });
          },

          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: root,
                  start,
                  once: true,
                },
              }),
        },
      );
    }, root);

    return () => {
      context.revert();

      root.querySelectorAll<HTMLElement>("[data-mask]").forEach((mask) => {
        mask.style.removeProperty("overflow");
      });
    };
  }, [text, mode, immediate, duration, delay, ease, start]);

  const pieces = mode === "words" ? text.split(/\s+/) : [text];

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>

      {pieces
        .map((piece, index) => (
          <span
            aria-hidden="true"
            data-mask
            key={`${piece}-${index}`}
            className="inline-block max-w-full overflow-hidden px-[0.08em] py-[0.22em] -mx-[0.08em] -my-[0.22em] align-bottom motion-reduce:overflow-visible"
          >
            <span data-word className="inline-block max-w-full">
              {piece}
            </span>
          </span>
        ))
        .reduce<React.ReactNode[]>(
          (all, node, index) => (index ? [...all, " ", node] : [node]),
          [],
        )}
    </span>
  );
}

export function ImageReveal({
  src,
  alt,
  className = "",
  imageClassName = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  direction = "right",
  priority = false,
  parallax = true,
  immediate = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  direction?: "left" | "right";
  priority?: boolean;
  parallax?: boolean;
  immediate?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current || !picture.current || !motionAllowed()) return;
    const container = root.current;
    const image = picture.current;
    const context = gsap.context(() => {
      gsap.fromTo(
        container,
        {
          clipPath:
            direction === "right" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
        },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power3.inOut",
          clearProps: "clipPath",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: container,
                  start: "top 84%",
                  once: true,
                },
              }),
        },
      );
      gsap.fromTo(
        image,
        { scale: 1.16 },
        {
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          clearProps: "scale",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: container,
                  start: "top 84%",
                  once: true,
                },
              }),
        },
      );
      if (
        parallax &&
        window.matchMedia("(min-width: 768px) and (hover: hover)").matches
      )
        gsap.fromTo(
          image,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          },
        );
    }, container);
    return () => context.revert();
  }, [src, direction, immediate, parallax]);
  return (
    <div
      ref={root}
      className={`group relative isolate overflow-hidden bg-secondary ${className}`}
    >
      <div ref={picture} className="absolute inset-[-5%] will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover transition-transform duration-700 ${imageClassName}`}
        />
      </div>
    </div>
  );
}

export function Parallax({
  children,
  className = "",
  distance = 32,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !ref.current ||
      !motionAllowed() ||
      !window.matchMedia("(min-width: 768px)").matches
    )
      return;
    const context = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: -distance },
        {
          y: distance,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        },
      );
    }, ref);
    return () => context.revert();
  }, [distance]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current || !motionAllowed()) return;
    const target = ref.current;
    const count = { value: 0 };
    const context = gsap.context(() => {
      gsap.to(count, {
        value,
        duration: 1.5,
        ease: "power2.out",
        snap: { value: 1 },
        onUpdate: () => {
          target.textContent = `${String(Math.round(count.value)).padStart(2, "0")}${suffix}`;
        },
        scrollTrigger: { trigger: target, start: "top 90%", once: true },
      });
    }, target);
    return () => context.revert();
  }, [value, suffix]);
  return (
    <span ref={ref} className={className}>
      {String(value).padStart(2, "0")}
      {suffix}
    </span>
  );
}

export function HoverAnimation({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const target = ref.current;
    if (
      !target ||
      !motionAllowed() ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    const xTo = gsap.quickTo(target, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(target, "y", {
      duration: 0.45,
      ease: "power3.out",
    });
    const move = (event: PointerEvent) => {
      const rect = target.getBoundingClientRect();
      xTo((event.clientX - rect.left - rect.width / 2) * 0.12);
      yTo((event.clientY - rect.top - rect.height / 2) * 0.12);
    };
    const reset = () => {
      xTo(0);
      yTo(0);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerleave", reset);
    return () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerleave", reset);
      gsap.killTweensOf(target);
      gsap.set(target, { clearProps: "transform" });
    };
  }, []);
  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  );
}

export function RevealText({
  as: Tag = "h2",
  children,
  className = "",
  duration = 0.95,
  delay = 0,
  ease = "power3.out",
  start = "top 88%",
}: {
  as?: "h2" | "p";
  children: React.ReactNode;
  className?: string;
} & Timing) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const target = ref.current;
    if (!target || !motionAllowed()) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        target,
        { y: Tag === "h2" ? 34 : 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          ease,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: target, start, once: true },
        },
      );
    }, target);

    return () => context.revert();
  }, [Tag, duration, delay, ease, start]);

  return (
    <Tag
      ref={(node) => {
        ref.current = node;
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const ref = useRef<HTMLDivElement>(null);
  const leaving = useRef(false);
  const previousPathname = useRef(pathname);

  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Handle page entrance and scroll reset
  useLayoutEffect(() => {
    const root = ref.current;

    if (!root) return;

    leaving.current = false;

    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
      resetTimer.current = null;
    }

    const pageChanged = previousPathname.current !== pathname;

    previousPathname.current = pathname;

    // Reset scroll before the browser paints the new page
    if (pageChanged && !window.location.hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }

    const context = gsap.context(() => {
      if (!motionAllowed()) {
        gsap.set(root, { opacity: 1 });
        return;
      }

      gsap.fromTo(
        root,
        {
          opacity: 0.86,
        },
        {
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "opacity",
          overwrite: "auto",
        },
      );
    }, root);

    // Refresh GSAP after the scroll position is corrected
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(frame);
      context.revert();
    };
  }, [pathname]);

  // Handle page exit animation
  useEffect(() => {
    const handle = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;

      if (!link || link.target || link.hasAttribute("download")) {
        return;
      }

      const url = new URL(link.href, window.location.href);

      // Ignore external links
      if (url.origin !== window.location.origin) {
        return;
      }

      // Preserve same-page navigation and anchor links
      if (url.pathname === window.location.pathname || url.hash) {
        return;
      }

      if (!motionAllowed() || !ref.current) {
        return;
      }

      event.preventDefault();

      if (leaving.current) return;

      leaving.current = true;

      gsap.to(ref.current, {
        opacity: 0.82,
        duration: 0.22,
        ease: "power2.inOut",
        overwrite: "auto",

        onComplete: () => {
          router.push(url.pathname + url.search, {
            scroll: false,
          });
        },
      });

      // Safety fallback if navigation fails
      resetTimer.current = setTimeout(() => {
        if (leaving.current && ref.current) {
          gsap.to(ref.current, {
            opacity: 1,
            duration: 0.25,
            overwrite: "auto",
            clearProps: "opacity",
          });

          leaving.current = false;
        }
      }, 6000);
    };

    document.addEventListener("click", handle, true);

    return () => {
      document.removeEventListener("click", handle, true);

      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }

      if (ref.current) {
        gsap.killTweensOf(ref.current);
      }
    };
  }, [router]);

  return <div ref={ref}>{children}</div>;
}
