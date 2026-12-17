import Image from "next/image";
import Link from "next/link";
import {
  Action,
  EnquiryBand,
  Label,
  heading,
  shell,
  section,
} from "./components/ui";
import {
  AboutPreview,
  FAQ,
  Heritage,
  ManufacturingPreview,
  ProductPortfolio,
  Values,
} from "./components/Marketing";
import { ApplicationAccordion } from "./components/ApplicationAccordion";
import { ContactForm } from "./components/ContactForm";

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="relative isolate flex items-center justify-center overflow-hidden text-center text-white">
        <Image
          src="/assets/images/manufacturing_blending_plant_1795415831959.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-apex-obsidian/70" />
        <div className={shell + " pt-32 pb-20"}>
          <div className="mx-auto max-w-4xl">
            <p className="mx-auto w-fit rounded-full border border-apex-accent/50 bg-apex-obsidian/50 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-[.2em] text-apex-accent">
              Apex Lube · Apex Group
            </p>
            <h1 className="mt-8 break-words font-display text-[clamp(2.2rem,4vw,4.5rem)] font-extrabold uppercase leading-[.96] tracking-[-.05em] motion-safe:animate-[fade-in_.8s_ease-out]">
              Lubrication that drives{" "}
              <span className="text-apex-accent">performance.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/85">
              Automotive and industrial lubricant ranges shaped by a Hyderabad
              business heritage and a focus on practical applications.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Action href="/products">Explore Products</Action>
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/60 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                About Apex Lube
              </Link>
            </div>
          </div>
        </div>
      </section>
      <AboutPreview />
      {/* <Heritage /> */}
      <ProductPortfolio limit={6} />
      <ManufacturingPreview />
      <section className={shell + " " + section}>
        <div className="mb-10 grid gap-4 md:grid-cols-2 md:items-end">
          <div>
            <Label>Applications</Label>
            <h2 className={heading + " mt-5"}>
              Where performance{" "}
              <span className="text-apex-accent-accessible dark:text-apex-accent">
                matters.
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-secondary">
            Choose an application to see the relevant product families and
            discuss the right fit for your equipment.
          </p>
        </div>
        <ApplicationAccordion />
      </section>
      <Values />
      <FAQ />
      <section className={shell + " " + section}>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left content */}
          <div className="min-w-0 lg:col-span-5">
            <Label>Business enquiries</Label>

            <h2 className={heading + " mt-5"}>
              Let&apos;s move your business{" "}
              <span className="text-apex-accent-accessible dark:text-apex-accent">
                forward.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-secondary">
              Looking for automotive lubricants, industrial oils or bulk supply
              solutions? Share your requirements with Apex Lube to discuss
              suitable products for your business.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "Product Enquiries",
                  description:
                    "Explore automotive oils, industrial lubricants, greases and specialty products for your application.",
                },
                {
                  title: "Bulk Supply & Distribution",
                  description:
                    "Share your quantity requirements, distribution plans and business needs.",
                },
                {
                  title: "Technical Support",
                  description:
                    "Request product specifications and share your machinery or vehicle lubrication requirements.",
                },
              ].map((item, index) => (
                <article
                  key={item.title}
                  className="apex-glass-surface apex-glass-adaptive rounded-2xl p-5 md:p-6"
                >
                  <span className="font-mono text-xs font-semibold tracking-widest text-apex-accent-accessible dark:text-apex-accent">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-base leading-7 text-secondary">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right-side form */}
          <div className="w-full min-w-0 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
      {/* <EnquiryBand
        title="Explore the full range."
        text="Find a lubricant family that suits your application, then enquire about current details."
      /> */}
    </main>
  );
}
