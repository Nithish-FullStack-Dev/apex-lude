// app/partners/page.tsx

import type { Metadata } from "next";

import {
  ArrowUpRight,
  Handshake,
  Globe2,
  Truck,
  PackageCheck,
} from "lucide-react";

import { ContactForm } from "../components/ContactForm";

import { Label, PageHero, heading, section, shell } from "../components/ui";

export const metadata: Metadata = {
  title: "Distribution & Business Partnerships",
  description:
    "Discuss dealership, distribution, fleet and bulk lubricant supply with Apex Natural Lubes & Chemicals FZCO.",
};

const PARTNERSHIP_TYPES = [
  {
    icon: Globe2,
    title: "Distribution",
    description: "Regional and international distribution.",
  },
  {
    icon: Handshake,
    title: "Dealership",
    description: "Long-term commercial partnerships.",
  },
  {
    icon: Truck,
    title: "Fleet solutions",
    description: "Automotive and commercial requirements.",
  },
  {
    icon: PackageCheck,
    title: "Bulk supply",
    description: "Industrial and high-volume requirements.",
  },
];

export default function PartnersPage() {
  return (
    <main className="w-full min-w-0 overflow-x-clip">
      {/* PAGE HERO */}

      <PageHero
        label="Business / 06"
        title="Let's move"
        accent="together."
        description="Start a conversation about distribution, dealership, fleet or bulk supply requirements."
        image="/assets/images/industry_marine_heavy_duty_1795415832876.jpg"
      />

      {/* BUSINESS ENQUIRY SECTION */}

      <section className={`${section} w-full`} id="business-enquiry">
        <div className={`${shell} w-full min-w-0`}>
          {/* DEDICATED RESPONSIVE GRID */}

          <div
            className="
              grid w-full min-w-0 grid-cols-1
              items-start gap-10
              md:gap-12
              lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]
              lg:gap-14
              xl:gap-20
            "
          >
            {/* LEFT COLUMN */}

            <div className="min-w-0">
              <Label>Business enquiries</Label>

              <h2
                className={`
                  ${heading}
                  mt-6 break-words
                `}
              >
                Tell us about your <span className="text-primary">market.</span>
              </h2>

              <p
                className="
                  mt-6 max-w-xl
                  text-description leading-7 text-muted
                  sm:text-[15px] sm:leading-8
                "
              >
                The portfolio covers automotive and industrial product families.
                If you are a distributor, dealer, fleet operator or bulk buyer,
                share your location, relevant categories, expected volumes and
                any technical requirements.
              </p>

              <div
                className="
                  mt-8 border-t border-line pt-6
                  text-description leading-7 text-muted
                  sm:mt-10 sm:text-[15px]
                "
              >
                The team can discuss product fit, commercial terms and
                availability after reviewing your enquiry.
              </div>

              {/* PARTNERSHIP OPPORTUNITIES */}

              <div className="mt-9 sm:mt-12">
                <div
                  className="
                    mb-5 flex items-center
                    justify-between gap-3
                  "
                >
                  <h3
                    className="
                      text-xs font-bold uppercase
                      tracking-[0.15em] text-primary
                    "
                  >
                    Partnership opportunities
                  </h3>

                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-primary"
                  />
                </div>

                <div
                  className="
                    grid grid-cols-1 gap-3
                    sm:grid-cols-2
                  "
                >
                  {PARTNERSHIP_TYPES.map(
                    ({ icon: Icon, title, description }) => (
                      <div
                        key={title}
                        className="
                          group min-w-0
                          border border-line
                          bg-secondary/40 p-4
                          transition-colors duration-300
                          hover:border-primary/50
                          hover:bg-secondary
                          sm:p-5
                        "
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="
                            mb-4 text-primary
                            transition-transform
                            duration-300
                            group-hover:-translate-y-1
                          "
                        />

                        <h4
                          className="
                            text-sm font-semibold
                            text-foreground
                          "
                        >
                          {title}
                        </h4>

                        <p
                          className="
                            mt-2 text-xs leading-6
                            text-muted
                          "
                        >
                          {description}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN — CONTACT FORM */}

            <div
              className="
                relative w-full min-w-0
                self-start
              "
            >
              <ContactForm selected="Distribution / partnership" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
