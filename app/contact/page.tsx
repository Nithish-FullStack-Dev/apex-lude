import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "../components/ContactForm";
import { Label, PageHero, heading, shell, section } from "../components/ui";
import { ContactFromQuery } from "./ContactFromQuery";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Enquire about Apex Lube automotive and industrial lubricant products and applications.",
};

const enquiryDetails = [
  {
    title: "Product Enquiries",
    description:
      "Explore automotive oils, industrial lubricants, greases and specialty products for your application.",
  },
  {
    title: "Bulk Supply & Distribution",
    description:
      "Discuss bulk lubricant requirements, distribution opportunities and long-term supply needs.",
  },
  {
    title: "Technical Support",
    description:
      "Request product specifications and share your vehicle, machinery or industrial lubrication requirements.",
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        label="Contact / 07"
        title="Let's get"
        accent="moving."
        description="Tell us what you need to lubricate and our team can review your enquiry."
        image="/assets/images/3.png"
      />

      <section className={shell + " " + section}>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left content */}
          <div className="min-w-0 lg:col-span-5">
            <Label>Business enquiries</Label>

            <h2 className={heading + " mt-5"}>
              Start a{" "}
              <span className="text-apex-accent-accessible dark:text-apex-accent">
                conversation.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-secondary">
              Connect with Apex Lube for automotive and industrial lubrication
              products, bulk supply and technical enquiries. Share your
              requirements with our team.
            </p>

            {/* Enquiry cards */}
            <div className="mt-8 space-y-4">
              {enquiryDetails.map((item, index) => (
                <article
                  key={item.title}
                  className="
                    apex-glass-surface apex-glass-adaptive
                    rounded-2xl p-5 md:p-6
                    transition duration-300
                    hover:-translate-y-1
                  "
                >
                  <span
                    className="
                      font-mono text-xs font-semibold
                      tracking-widest
                      text-apex-accent-accessible dark:text-apex-accent
                    "
                  >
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
            <Suspense fallback={<ContactForm />}>
              <ContactFromQuery />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
