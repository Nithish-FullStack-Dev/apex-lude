import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { APEX_CONTACT, PRODUCT_CATEGORIES } from "./data/apexData";
import { ContactForm } from "./components/ContactForm";
import {
  IndustrySelector,
  FeaturedRange,
  MotionStage,
  ProductFinder,
  ProductVisual,
} from "./components/Interactive";
import {
  Action,
  EnquiryBand,
  ImagePanel,
  Label,
  heading,
  section,
  shell,
} from "./components/ui";
import {
  RevealText,
  StaggerReveal,
  TextReveal,
} from "./components/motion/Motion";

export const metadata: Metadata = {
  title: "Automotive & Industrial Lubricants",
  description:
    "Explore Apex Lubricants' automotive and industrial product ranges, UAE operations, applications and business enquiries.",
};

const faqs = [
  [
    "How do I choose a lubricant grade?",
    "Start with your equipment manufacturer's viscosity and performance requirements. Search the range by grade or application, then contact our team to confirm the specific formulation.",
  ],
  [
    "Do you supply both automotive and industrial lubricants?",
    "Yes. The current portfolio includes engine oils, gear and transmission oils, hydraulic oils, industrial lubricants, greases, coolants and brake fluids.",
  ],
  [
    "Can I enquire about distribution or bulk supply?",
    "Yes. Share your market, required categories and approximate volume through the business enquiry form so the team can discuss availability.",
  ],
  [
    "Where can I request technical information?",
    "Use the technical enquiry option and include the product family, intended application and any required specification. Confirm current technical data directly with the team.",
  ],
];

export default function HomePage() {
  return (
    <main>
      <section className="relative isolate min-h-[760px] overflow-hidden border-b border-line pt-32 pb-10 md:min-h-[850px] md:pt-44">
        <div className="absolute inset-y-0 right-0 -z-10 w-full opacity-40 md:w-[60%] md:opacity-90">
          <ImagePanel
            src="/assets/images/1.png"
            alt="Apex engine oil product presentation"
            className="h-full w-full"
            priority
          />

          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div
          className={`${shell} flex min-h-[620px] min-w-0 flex-col justify-between md:min-h-[640px]`}
        >
          <MotionStage>
            <div data-reveal>
              <Label>Automotive / Industrial / Marine</Label>
            </div>

            <h1 className="mt-9 w-full max-w-6xl overflow-visible font-heading text-heading-h1 leading-[1.1] font-semibold tracking-[-0.055em]">
              <TextReveal
                text="Made to"
                mode="line"
                immediate
                className="block overflow-visible"
              />

              <TextReveal
                text="move what"
                mode="line"
                immediate
                delay={0.12}
                className="block overflow-visible text-primary"
              />

              <TextReveal
                text="matters."
                mode="line"
                immediate
                delay={0.24}
                className="block overflow-visible"
              />
            </h1>

            <p
              data-reveal
              className="mt-8 max-w-md text-description leading-8 text-muted"
            >
              Lubricant ranges for engines, fleets and industrial equipment.
              Explore by application and talk to our UAE team about your
              specific requirement.
            </p>

            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <Action href="/products">Explore products</Action>

              <Action href="/contact" outline>
                Make an enquiry
              </Action>
            </div>
          </MotionStage>

          <div className="mt-16 flex items-end justify-between gap-4 border-t border-line pt-5 text-label-compact font-bold uppercase tracking-[0.2em] text-muted">
            <span>Engineered for the work ahead</span>

            <Link
              href="#about"
              className="flex items-center gap-2 text-primary motion-safe:animate-pulse"
            >
              Scroll to explore <ArrowDown size={15} />
            </Link>
          </div>
        </div>
      </section>

      <MotionStage
        className={`${shell} ${section} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}
      >
        <div data-reveal>
          <Label>01 / The company</Label>

          <p className="mt-8 max-w-xs text-description leading-7 text-muted">
            Apex Lubricants Factory LLC
            <br />
            Dubai office · Ajman factory
          </p>
        </div>

        <div id="about">
          <h2 className={heading}>
            <TextReveal text="A range built around" />{" "}
            <span className="text-primary">
              <TextReveal text="real operating demands." />
            </span>
          </h2>

          <p
            data-reveal
            className="mt-8 max-w-2xl text-description leading-8 text-muted"
          >
            From passenger vehicles and heavy duty fleets to hydraulic and plant
            machinery, the portfolio brings together eight product families. Our
            Dubai office and Ajman factory provide direct points of contact for
            product selection and supply enquiries.
          </p>

          <div data-reveal className="mt-8">
            <Action href="/about" outline>
              About the company
            </Action>
          </div>
        </div>
      </MotionStage>

      <section className="relative isolate overflow-hidden bg-secondary py-20 md:py-28">
        <div className={`${shell} relative z-10`}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <Label>02 / Product portfolio</Label>

              <h2 className={`${heading} mt-6`}>
                The right range for{" "}
                <span className="text-primary">every application.</span>
              </h2>
            </div>

            <p className="max-w-lg text-description leading-relaxed text-muted lg:justify-self-end">
              Explore our range of automotive and industrial lubricants,
              designed to support different vehicle types, machinery and
              operating requirements.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {PRODUCT_CATEGORIES.map((product, i) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-linear-to-br from-white/10 to-white/2 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.15)] backdrop-blur-2xl transition-colors duration-300 hover:border-primary/50 hover:from-white/15"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/50 to-transparent" />

                <div className="relative aspect-[16/11] overflow-hidden rounded-xl">
                  <ProductVisual index={i} alt={product.title} />

                  <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/30 px-3 py-2 text-label-compact font-semibold text-white backdrop-blur-xl">
                    {product.index} /{" "}
                    {String(PRODUCT_CATEGORIES.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col px-3 pb-4 pt-6 md:px-4">
                  <h3 className="font-heading text-heading-h3 font-semibold leading-tight tracking-tight">
                    {product.title}
                  </h3>

                  <p className="mt-3 text-description leading-relaxed text-muted">
                    {product.applications[0]}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                      <span className="text-button font-semibold uppercase tracking-wider text-primary">
                        Explore Range
                      </span>

                      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-primary backdrop-blur-md transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-background">
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FeaturedRange />

      <section className={`${shell} ${section}`}>
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <Label>03 / Find your lubricant</Label>

            <h2 data-no-motion className={`${heading} mt-6`}>
              <TextReveal text="Start with the" />{" "}
              <span className="text-primary">
                <TextReveal text="application." />
              </span>
            </h2>

            <p className="mt-6 max-w-md text-description leading-8 text-muted">
              Search the existing portfolio by product name, viscosity grade or
              use. A precise recommendation depends on the equipment
              specification.
            </p>
          </div>

          <ProductFinder compact />
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className={shell}>
          <div className="mb-12 grid gap-8 lg:grid-cols-2">
            <div>
              <Label>04 / Where we work</Label>

              <RevealText className={`${heading} mt-6`}>
                Across the machines that{" "}
                <span className="text-primary">keep moving.</span>
              </RevealText>
            </div>

            <p className="max-w-lg self-end text-description leading-8 text-muted">
              Automotive, transport, construction, manufacturing, marine and
              agricultural applications feature across the current range.
            </p>
          </div>

          <IndustrySelector />
        </div>
      </section>

      <section className={`${shell} ${section}`}>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <MotionStage>
            <Label>05 / Manufacturing</Label>

            <h2 data-reveal className={`${heading} mt-6`}>
              From the factory to{" "}
              <span className="text-primary">the field.</span>
            </h2>

            <p
              data-reveal
              className="mt-7 max-w-xl text-description leading-8 text-muted"
            >
              The company lists an Ajman factory and a broad automotive and
              industrial portfolio. Discuss formulation, testing, batch
              documentation and supply details directly with the team for the
              grade you need.
            </p>

            <div data-reveal className="mt-8">
              <Action href="/manufacturing" outline>
                Explore manufacturing
              </Action>
            </div>
          </MotionStage>

          <ImagePanel
            src="/assets/images/manufacturing_blending_plant_1795415831959.jpg"
            alt="Illustrative industrial blending equipment"
            className="h-[360px] md:h-[560px]"
          />
        </div>
      </section>

      <section className="border-y border-line bg-secondary py-20 md:py-28">
        <div
          className={`${shell} grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20`}
        >
          <div>
            <Label>06 / Quality approach</Label>

            <RevealText className={`${heading} mt-6`}>
              Confidence begins with{" "}
              <span className="text-primary">the right data.</span>
            </RevealText>

            <div className="mt-8">
              <Action href="/quality" outline>
                Quality information
              </Action>
            </div>
          </div>

          <div>
            {[
              [
                "Specification led selection",
                "Compare the application and viscosity information listed for each range with the equipment maker's requirements.",
              ],
              [
                "Technical discussion",
                "Request current product documentation, packaging information and any specific approvals from the team before use.",
              ],
              [
                "Direct business contact",
                "The Dubai office and Ajman factory are available for product and supply enquiries.",
              ],
            ].map(([title, text]) => (
              <div key={title} className="border-t border-line py-6">
                <h3 className="font-heading text-heading-h3">{title}</h3>

                <p className="mt-3 text-description leading-7 text-muted">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${shell} ${section} grid gap-12 lg:grid-cols-2 lg:gap-20`}
      >
        <div>
          <Label>07 / Business opportunities</Label>

          <RevealText className={`${heading} mt-6`}>
            Let&apos;s build the next{" "}
            <span className="text-primary">connection.</span>
          </RevealText>

          <RevealText
            as="p"
            delay={0.12}
            className="mt-7 max-w-lg text-description leading-8 text-muted"
          >
            For dealership, distribution, fleet or bulk enquiries, send your
            market, relevant product families and expected volume. The team can
            discuss fit and availability.
          </RevealText>

          <div className="mt-8">
            <Action href="/partners">Business enquiries</Action>
          </div>
        </div>

        <ImagePanel
          src="/assets/images/industry_heavy_industrial_1795415832052.jpg"
          alt="Illustrative heavy industrial machinery"
          className="h-[340px] md:h-[480px]"
        />
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div
          className={`${shell} grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16`}
        >
          <div>
            <Label>08 / Common questions</Label>

            <RevealText className={`${heading} mt-6`}>
              Good questions.{" "}
              <span className="text-primary">Clear answers.</span>
            </RevealText>
          </div>

          <div>
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group border-t border-line py-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-subheading font-medium marker:hidden">
                  {question}

                  <span className="text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 max-w-2xl text-description leading-7 text-muted">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className={`${shell} ${section} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}
      >
        <div>
          <Label>09 / Contact</Label>

          <RevealText className={`${heading} mt-6`}>
            Tell us what you <span className="text-primary">need to move.</span>
          </RevealText>

          <RevealText
            as="p"
            delay={0.12}
            className="mt-7 max-w-md text-description leading-8 text-muted"
          >
            Share the application, grade or supply requirement. Your email app
            will open with the enquiry prepared.
          </RevealText>

          <a
            href={`mailto:${APEX_CONTACT.email}`}
            className="mt-8 block text-description text-primary hover:underline"
          >
            {APEX_CONTACT.email}
          </a>

          <a
            href={`tel:${APEX_CONTACT.phone}`}
            className="mt-3 block text-description text-primary hover:underline"
          >
            {APEX_CONTACT.phone}
          </a>
        </div>

        <ContactForm />
      </section>

      <EnquiryBand
        title="Ready to explore the full range?"
        text="Browse the portfolio by product family and get in touch for precise product information."
      />
    </main>
  );
}
