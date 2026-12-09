"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { APEX_CONTACT, PRODUCT_CATEGORIES } from "../data/apexData";
import {
  validateContactInquiry,
  type ContactInquiryInput,
} from "../utils/apexLogic";
import { button } from "./ui";

const inputClass =
  "w-full border-b border-line bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary";
const labelClass =
  "block text-[10px] font-bold uppercase tracking-[0.15em] text-primary";

export function ContactForm({ selected }: { selected?: string | null }) {
  const [form, setForm] = useState<ContactInquiryInput>({
    name: "",
    email: "",
    phone: "",
    company: "",
    category: selected ?? "General product enquiry",
    message: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactInquiryInput, string>>
  >({});
  const [status, setStatus] = useState("");
  const update = (key: keyof ContactInquiryInput, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setStatus("");
  };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateContactInquiry(form);
    setErrors(result.errors);
    if (!result.valid) {
      setStatus("Please check the highlighted fields.");
      return;
    }
    const subject = encodeURIComponent(`Apex enquiry — ${form.category}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "Not provided"}\nCompany: ${form.company || "Not provided"}\nEnquiry: ${form.category}\n\n${form.message}`,
    );
    setStatus(
      "Your email application should open with your enquiry. Please send it there to complete your request.",
    );
    window.location.href = `mailto:${APEX_CONTACT.email}?subject=${subject}&body=${body}`;
  };
  return (
    <form
      onSubmit={submit}
      noValidate
      className="border border-line bg-secondary p-5 sm:p-8 lg:p-10"
    >
      <div className="mb-8 flex items-center justify-between border-b border-line pb-5">
        <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
          Product / business enquiry
        </span>
        <span className="text-xs text-muted">* Required</span>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className={labelClass}>
          Full name *
          <input
            required
            autoComplete="name"
            className={inputClass}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <small className="mt-2 block text-foreground normal-case tracking-normal">
              {errors.name}
            </small>
          )}
        </label>
        <label className={labelClass}>
          Email address *
          <input
            required
            type="email"
            autoComplete="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <small className="mt-2 block text-foreground normal-case tracking-normal">
              {errors.email}
            </small>
          )}
        </label>
        <label className={labelClass}>
          Phone number
          <input
            type="tel"
            autoComplete="tel"
            className={inputClass}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <small className="mt-2 block text-foreground normal-case tracking-normal">
              {errors.phone}
            </small>
          )}
        </label>
        <label className={labelClass}>
          Company / fleet
          <input
            autoComplete="organization"
            className={inputClass}
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
          />
        </label>
      </div>
      <label className={`${labelClass} mt-6`}>
        Enquiry category
        <select
          className={`${inputClass} bg-secondary`}
          value={form.category}
          onChange={(e) => update("category", e.target.value)}
        >
          <option>General product enquiry</option>
          <option>Distribution / partnership</option>
          <option>Bulk supply</option>
          <option>Technical enquiry</option>
          {PRODUCT_CATEGORIES.map((p) => (
            <option key={p.id}>{p.title}</option>
          ))}
        </select>
      </label>
      <label className={`${labelClass} mt-6`}>
        Your message *
        <textarea
          required
          rows={5}
          className={inputClass}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <small className="mt-2 block text-foreground normal-case tracking-normal">
            {errors.message}
          </small>
        )}
      </label>
      <p className="mt-6 text-xs leading-6 text-muted">
        This form prepares an email in your device&apos;s email application.
        Sending is completed there.
      </p>
      <button type="submit" className={`${button} mt-6`}>
        Prepare enquiry email <ArrowUpRight size={18} />
      </button>
      <p className="mt-4 text-xs leading-6 text-muted" role="status">
        {status}
      </p>
    </form>
  );
}
