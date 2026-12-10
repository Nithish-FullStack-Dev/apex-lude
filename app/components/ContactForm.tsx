"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { ArrowUpRight, ChevronDown, Loader2 } from "lucide-react";

import { toast, Toaster } from "sonner";

import { PRODUCT_CATEGORIES } from "../data/apexData";
import { button } from "./ui";

/* =========================================
   API CONFIGURATION
========================================= */

const API_URL =
  "https://script.google.com/macros/s/AKfycbwldKST3nW7ilInlIs5YlO__avawIsLqTnwqetT_snnz50h8-HLychp_YB30eOWi1uG3w/exec";

const SOURCE = "apex-natural-lubes";

const DEFAULT_CATEGORY = "General product enquiry";

/* =========================================
   TYPES
========================================= */

interface ContactFormProps {
  selected?: string | null;
}

interface ContactInquiryInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactInquiryInput, string>>;

interface ApiResponse {
  success: boolean;
  message?: string;
  enquiryId?: string;
  submittedAt?: string;
  errors?: FormErrors;
}

/* =========================================
   COUNTRY CODES
========================================= */

const COUNTRIES = [
  { code: "+971", label: "UAE", min: 9, max: 9 },
  { code: "+91", label: "India", min: 10, max: 10 },
  { code: "+966", label: "Saudi Arabia", min: 9, max: 9 },
  { code: "+974", label: "Qatar", min: 8, max: 8 },
  { code: "+968", label: "Oman", min: 8, max: 8 },
  { code: "+965", label: "Kuwait", min: 8, max: 8 },
  { code: "+973", label: "Bahrain", min: 8, max: 8 },
  { code: "+44", label: "United Kingdom", min: 10, max: 10 },
  { code: "+1", label: "USA / Canada", min: 10, max: 10 },
  { code: "+92", label: "Pakistan", min: 10, max: 10 },
  { code: "+880", label: "Bangladesh", min: 10, max: 10 },
  { code: "+65", label: "Singapore", min: 8, max: 8 },
  { code: "other", label: "Other country", min: 8, max: 15 },
] as const;

/* =========================================
   ENQUIRY CATEGORIES
========================================= */

const CATEGORIES = Array.from(
  new Set([
    DEFAULT_CATEGORY,
    "Distribution / partnership",
    "Bulk supply",
    "Technical enquiry",
    ...PRODUCT_CATEGORIES.map((product) => product.title),
  ]),
);

function resolveCategory(selected?: string | null) {
  return selected && CATEGORIES.includes(selected)
    ? selected
    : DEFAULT_CATEGORY;
}

function getInitialValues(selected?: string | null): ContactInquiryInput {
  return {
    name: "",
    email: "",
    phone: "",
    company: "",
    category: resolveCategory(selected),
    message: "",
  };
}

/* =========================================
   TAILWIND STYLES
========================================= */

const inputClass =
  "w-full min-w-0 rounded-none border-0 border-b " +
  "border-line bg-transparent px-0 py-3 " +
  "text-base sm:text-[15px] font-normal normal-case tracking-normal " +
  "text-foreground outline-none transition-colors " +
  "duration-200 placeholder:text-muted " +
  "focus:border-primary aria-invalid:border-red-500 " +
  "disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "flex min-w-0 flex-col gap-2 text-[12px] " +
  "font-bold uppercase tracking-[0.08em] text-primary";

const errorClass =
  "block text-[12px] font-medium normal-case " +
  "tracking-normal leading-relaxed text-red-500";

const selectClass =
  "w-full min-w-0 cursor-pointer appearance-none " +
  "rounded-md border border-line bg-[#222930] " +
  "h-12 px-3 pr-9 text-base sm:text-[14px] font-medium " +
  "normal-case tracking-normal text-white " +
  "outline-none transition-colors duration-200 " +
  "focus:border-primary focus:ring-2 focus:ring-primary/20 " +
  "aria-invalid:border-red-500 disabled:cursor-not-allowed " +
  "disabled:opacity-60 [color-scheme:dark]";

/* =========================================
   PHONE VALIDATION
========================================= */

function validatePhone(phone: string, countryCode: string): string | undefined {
  if (!phone) {
    return "Mobile number is required.";
  }

  if (countryCode === "other") {
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      return "Enter a valid international number with country code.";
    }

    if (phone.startsWith("+91") && !/^\+91[6-9]\d{9}$/.test(phone)) {
      return "Enter a valid Indian mobile number.";
    }

    if (phone.startsWith("+971") && !/^\+9715[024568]\d{7}$/.test(phone)) {
      return "Enter a valid UAE mobile number.";
    }

    return undefined;
  }

  const country = COUNTRIES.find((item) => item.code === countryCode);

  if (!country) {
    return "Please select a country code.";
  }

  if (!/^\d+$/.test(phone)) {
    return "Mobile number must contain only digits.";
  }

  if (phone.length < country.min || phone.length > country.max) {
    return `Enter a valid ${country.min}-digit mobile number.`;
  }

  if (countryCode === "+91" && !/^[6-9]\d{9}$/.test(phone)) {
    return "Enter a valid Indian mobile number.";
  }

  if (countryCode === "+971" && !/^5[024568]\d{7}$/.test(phone)) {
    return "Enter a valid UAE mobile number.";
  }

  if (/^(\d)\1+$/.test(phone)) {
    return "Enter a valid mobile number.";
  }

  return undefined;
}

/* =========================================
   FORM VALIDATION
========================================= */

function validateForm(
  values: ContactInquiryInput,
  countryCode: string,
): FormErrors {
  const errors: FormErrors = {};

  if (
    values.name.length < 2 ||
    values.name.length > 100 ||
    !/^[\p{L}\p{M}][\p{L}\p{M} .’'-]*$/u.test(values.name)
  ) {
    errors.name = "Please enter a valid full name.";
  }

  if (
    values.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneError = validatePhone(values.phone, countryCode);

  if (phoneError) {
    errors.phone = phoneError;
  }

  if (
    values.company.length > 160 ||
    (values.company && !/\p{L}/u.test(values.company))
  ) {
    errors.company = "Please enter a valid company name.";
  }

  if (!CATEGORIES.includes(values.category) || values.category.length > 160) {
    errors.category = "Please select an enquiry category.";
  }

  if (
    values.message.length < 10 ||
    values.message.length > 1500 ||
    !/\p{L}/u.test(values.message)
  ) {
    errors.message =
      "Please describe your requirements using 10–1,500 characters.";
  }

  return errors;
}

/* =========================================
   MAIN COMPONENT
========================================= */

export function ContactForm({ selected }: ContactFormProps) {
  const [form, setForm] = useState<ContactInquiryInput>(() =>
    getInitialValues(selected),
  );

  const [countryCode, setCountryCode] = useState("+971");

  const [errors, setErrors] = useState<FormErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [status, setStatus] = useState("");

  const [enquiryId, setEnquiryId] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  const honeypotRef = useRef<HTMLInputElement>(null);

  const submittingRef = useRef(false);

  const requestIdRef = useRef<string | null>(null);

  const previousSelectedRef = useRef(selected);

  const activeCountry = COUNTRIES.find(
    (country) => country.code === countryCode,
  );

  /* =========================================
     SYNC SELECTED PRODUCT CATEGORY
  ========================================= */

  useEffect(() => {
    if (isSubmitting || previousSelectedRef.current === selected) {
      return;
    }

    previousSelectedRef.current = selected;

    setForm((current) => ({
      ...current,
      category: resolveCategory(selected),
    }));

    setErrors((current) => ({
      ...current,
      category: undefined,
    }));

    setEnquiryId(null);
    setStatus("");
    requestIdRef.current = null;
  }, [selected, isSubmitting]);

  /* =========================================
     HANDLE FIELD CHANGES
  ========================================= */

  function update(key: keyof ContactInquiryInput, value: string) {
    let sanitizedValue = value;

    if (key === "name") {
      sanitizedValue = value.replace(/[^\p{L}\p{M} .’'-]/gu, "").slice(0, 100);
    }

    if (key === "phone") {
      if (countryCode === "other") {
        const digits = value.replace(/\D/g, "").slice(0, 15);

        sanitizedValue = digits ? `+${digits}` : "";
      } else {
        let digits = value.replace(/\D/g, "");

        const code = countryCode.replace("+", "");

        const maxLength = activeCountry?.max ?? 15;

        // Handle pasted international numbers.
        if (
          digits.startsWith(code) &&
          digits.length === maxLength + code.length
        ) {
          digits = digits.slice(code.length);
        } else if (
          digits.startsWith(`00${code}`) &&
          digits.length === maxLength + code.length + 2
        ) {
          digits = digits.slice(code.length + 2);
        }

        // Remove a domestic leading zero.
        if (digits.startsWith("0") && digits.length === maxLength + 1) {
          digits = digits.slice(1);
        }

        sanitizedValue = digits.slice(0, maxLength);
      }
    }

    setForm((current) => ({
      ...current,
      [key]: sanitizedValue,
    }));

    setErrors((current) => ({
      ...current,
      [key]: undefined,
    }));

    setStatus("");
    setEnquiryId(null);

    requestIdRef.current = null;
  }

  /* =========================================
     COUNTRY CODE CHANGE
  ========================================= */

  function changeCountry(value: string) {
    setCountryCode(value);

    setForm((current) => ({
      ...current,
      phone: "",
    }));

    setErrors((current) => ({
      ...current,
      phone: undefined,
    }));

    setStatus("");
    setEnquiryId(null);

    requestIdRef.current = null;
  }

  /* =========================================
     FIELD BLUR VALIDATION
  ========================================= */

  function handleBlur(key: keyof ContactInquiryInput) {
    const cleaned = {
      ...form,
      [key]: form[key].trim(),
    };

    const next = validateForm(cleaned, countryCode);

    setErrors((current) => ({
      ...current,
      [key]: next[key],
    }));
  }

  /* =========================================
     SUBMIT TO GOOGLE SHEETS
  ========================================= */

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) return;

    const clean: ContactInquiryInput = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      category: form.category.trim(),
      message: form.message.trim(),
    };

    const validationErrors = validateForm(clean, countryCode);

    setErrors(validationErrors);

    const firstError = Object.keys(validationErrors)[0];

    if (firstError) {
      setStatus("Please correct the highlighted fields.");

      toast.error("Please check your details", {
        description: "Complete all required fields correctly.",
      });

      const element = formRef.current?.elements.namedItem(firstError);

      if (element instanceof HTMLElement) {
        element.focus();
      }

      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setEnquiryId(null);
    setStatus("Submitting your enquiry...");

    const toastId = toast.loading("Submitting enquiry...", {
      description: "Please wait a moment.",
    });

    const controller = new AbortController();

    const timeout = window.setTimeout(() => {
      controller.abort();
    }, 45000);

    try {
      if (!requestIdRef.current) {
        requestIdRef.current = crypto.randomUUID();
      }

      const internationalPhone =
        countryCode === "other" ? clean.phone : `${countryCode}${clean.phone}`;

      const payload = {
        source: SOURCE,
        division: "Apex Natural Lubes & Chemicals FZCO",
        name: clean.name,
        email: clean.email,
        phone: internationalPhone,
        company: clean.company,
        category: clean.category,
        message: clean.message,
        requestId: requestIdRef.current,
        website: honeypotRef.current?.value || "",
      };

      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },

        body: JSON.stringify(payload),
        redirect: "follow",
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("The enquiry service is temporarily unavailable.");
      }

      const result: ApiResponse = await response.json();

      if (result.success !== true) {
        if (result.errors) {
          setErrors(result.errors);
        }

        throw new Error(result.message || "Unable to submit your enquiry.");
      }

      /* SUCCESS */

      setEnquiryId(result.enquiryId ?? null);

      setStatus(
        "Thank you! Your enquiry has been received. Our team will contact you shortly.",
      );

      toast.success("Enquiry submitted successfully!", {
        id: toastId,
        description: result.enquiryId
          ? `Your enquiry reference is ${result.enquiryId}.`
          : "Our team will contact you shortly.",
        duration: 7000,
      });

      /* RESET FORM */

      setForm(getInitialValues(selected));
      setErrors({});
      requestIdRef.current = null;

      if (honeypotRef.current) {
        honeypotRef.current.value = "";
      }
    } catch (error) {
      let message = "Unable to confirm submission. Please try again.";

      if (error instanceof Error) {
        if (error.name === "AbortError") {
          message = "The request timed out. Please try again.";
        } else if (error instanceof TypeError) {
          message =
            "Unable to connect to the enquiry service. Please check your connection.";
        } else {
          message = error.message;
        }
      }

      setStatus(message);

      toast.error("Submission unsuccessful", {
        id: toastId,
        description: message,
        duration: 6000,
      });
    } finally {
      window.clearTimeout(timeout);

      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {/* TOAST NOTIFICATIONS */}

      <Toaster position="top-right" richColors closeButton theme="dark" />

      <form
        ref={formRef}
        onSubmit={submit}
        noValidate
        aria-busy={isSubmitting}
        className="
          w-full min-w-0 border border-line
          bg-secondary p-4
          sm:p-8 lg:p-10
        "
      >
        {/* HONEYPOT */}

        <div className="hidden" aria-hidden="true">
          <input
            ref={honeypotRef}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* FORM HEADER */}

        <div
          className="
            mb-5 sm:mb-8 flex flex-wrap items-center
            justify-between gap-3
            border-b border-line pb-5
          "
        >
          <span className="text-label-compact font-bold uppercase tracking-widest text-primary">
            Product / business enquiry
          </span>

          <span className="text-label-small text-muted">* Required</span>
        </div>

        {/* BASIC INFORMATION */}

        <div
          className="
            grid min-w-0 grid-cols-1
            items-start gap-4 sm:gap-6 sm:grid-cols-2
          "
        >
          {/* FULL NAME */}

          <label htmlFor="apex-lubes-name" className={labelClass}>
            <span>Full name *</span>

            <input
              id="apex-lubes-name"
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="Enter your full name"
              className={inputClass}
              value={form.name}
              disabled={isSubmitting}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name ? "apex-lubes-name-error" : undefined
              }
            />

            {errors.name && (
              <small id="apex-lubes-name-error" className={errorClass}>
                {errors.name}
              </small>
            )}
          </label>

          {/* EMAIL */}

          <label htmlFor="apex-lubes-email" className={labelClass}>
            <span>Email address *</span>

            <input
              id="apex-lubes-email"
              name="email"
              required
              type="email"
              inputMode="email"
              maxLength={254}
              autoComplete="email"
              placeholder="name@company.com"
              className={inputClass}
              value={form.email}
              disabled={isSubmitting}
              onChange={(e) => update("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "apex-lubes-email-error" : undefined
              }
            />

            {errors.email && (
              <small id="apex-lubes-email-error" className={errorClass}>
                {errors.email}
              </small>
            )}
          </label>

          {/* INTERNATIONAL MOBILE NUMBER */}

          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor="apex-lubes-phone" className={labelClass}>
              Mobile number *
            </label>

            <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-2">
              {/* COUNTRY CODE SELECT */}

              <div className="relative w-[76px] sm:w-[84px] shrink-0">
                <select
                  name="countryCode"
                  aria-label="Country calling code"
                  value={countryCode}
                  disabled={isSubmitting}
                  onChange={(e) => changeCountry(e.target.value)}
                  className={`
                    ${selectClass.replace("px-3 pr-9", "px-2 pr-6")}
                  `}
                >
                  {COUNTRIES.map((country) => (
                    <option
                      key={country.code}
                      value={country.code}
                      className="bg-[#222930] text-white"
                    >
                      {country.code === "other" ? "Other" : country.code}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    right-2 top-1/2
                    -translate-y-1/2 text-primary
                  "
                />
              </div>

              {/* MOBILE INPUT */}

              <input
                id="apex-lubes-phone"
                name="phone"
                type="tel"
                required
                inputMode="tel"
                autoComplete={countryCode === "other" ? "tel" : "tel-national"}
                placeholder={
                  countryCode === "other"
                    ? "+ Country code"
                    : countryCode === "+971"
                      ? "50 123 4567"
                      : "Mobile number"
                }
                className={`${inputClass} h-12 min-w-0`}
                value={form.phone}
                disabled={isSubmitting}
                onChange={(e) => update("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone
                    ? "apex-lubes-phone-error"
                    : "apex-lubes-phone-hint"
                }
              />
            </div>

            {errors.phone ? (
              <small id="apex-lubes-phone-error" className={errorClass}>
                {errors.phone}
              </small>
            ) : (
              <div
                id="apex-lubes-phone-hint"
                className="
                  flex items-center justify-between
                  gap-2 text-description text-muted
                "
              >
                <span>
                  {countryCode === "other"
                    ? "Include your country code"
                    : activeCountry?.label}
                </span>

                {countryCode !== "other" && (
                  <span className="shrink-0 tabular-nums">
                    {form.phone.length}/{activeCountry?.max}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* COMPANY */}

          <label htmlFor="apex-lubes-company" className={labelClass}>
            <span>Company / fleet</span>

            <input
              id="apex-lubes-company"
              name="company"
              type="text"
              maxLength={160}
              autoComplete="organization"
              placeholder="Enter company name"
              className={inputClass}
              value={form.company}
              disabled={isSubmitting}
              onChange={(e) => update("company", e.target.value)}
              onBlur={() => handleBlur("company")}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={
                errors.company ? "apex-lubes-company-error" : undefined
              }
            />

            {errors.company && (
              <small id="apex-lubes-company-error" className={errorClass}>
                {errors.company}
              </small>
            )}
          </label>
        </div>

        {/* ENQUIRY CATEGORY */}

        <label
          htmlFor="apex-lubes-category"
          className={`${labelClass} mt-5 sm:mt-7`}
        >
          <span>Enquiry category *</span>

          <div className="relative w-full min-w-0">
            <select
              id="apex-lubes-category"
              name="category"
              required
              value={form.category}
              disabled={isSubmitting}
              onChange={(e) => update("category", e.target.value)}
              onBlur={() => handleBlur("category")}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={
                errors.category ? "apex-lubes-category-error" : undefined
              }
              className={selectClass}
            >
              {CATEGORIES.map((category) => (
                <option
                  key={category}
                  value={category}
                  className="
                    bg-[#222930] text-description
                    font-normal text-white
                  "
                >
                  {category}
                </option>
              ))}
            </select>

            <ChevronDown
              size={18}
              aria-hidden="true"
              className="
                pointer-events-none absolute
                right-3 top-1/2
                -translate-y-1/2 text-primary
              "
            />
          </div>

          {errors.category && (
            <small id="apex-lubes-category-error" className={errorClass}>
              {errors.category}
            </small>
          )}
        </label>

        {/* MESSAGE */}

        <label
          htmlFor="apex-lubes-message"
          className={`${labelClass} mt-5 sm:mt-7`}
        >
          <span>Your message *</span>

          <textarea
            id="apex-lubes-message"
            name="message"
            required
            rows={3}
            maxLength={1500}
            placeholder="Tell us about your product requirements, quantities or business enquiry..."
            className={`${inputClass} min-h-24 sm:min-h-32 resize-y`}
            value={form.message}
            disabled={isSubmitting}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message
                ? "apex-lubes-message-error"
                : "apex-lubes-message-count"
            }
          />

          <div
            className="
              flex items-start justify-between gap-3
            "
          >
            <div className="min-w-0">
              {errors.message && (
                <small id="apex-lubes-message-error" className={errorClass}>
                  {errors.message}
                </small>
              )}
            </div>

            <span
              id="apex-lubes-message-count"
              className="
                shrink-0 text-description font-normal
                tracking-normal tabular-nums text-muted
              "
            >
              {form.message.length}/1500
            </span>
          </div>
        </label>

        {/* FORM INFORMATION */}

        <p
          className="
            mt-6 text-label-footer
            leading-relaxed text-muted
          "
        >
          Submit your requirements and our team will contact you shortly to
          discuss the right product or business solution.
        </p>

        {/* SUBMIT BUTTON */}

        <button
          type="submit"
          disabled={isSubmitting}
          className={`
            ${button}
            group mt-6 flex min-h-14
            w-full items-center justify-between
            gap-4 text-button-large
            transition-all duration-300
            disabled:cursor-not-allowed
            disabled:opacity-60
          `}
        >
          <span>
            {isSubmitting ? "Submitting enquiry..." : "Submit enquiry"}
          </span>

          {isSubmitting ? (
            <Loader2
              size={20}
              aria-hidden="true"
              className="shrink-0 animate-spin"
            />
          ) : (
            <ArrowUpRight
              size={20}
              aria-hidden="true"
              className="
                shrink-0 transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          )}
        </button>

        {/* SUBMISSION STATUS */}

        <div role="status" aria-live="polite">
          {status && (
            <p
              className="
                mt-4 text-description
                leading-relaxed text-muted
              "
            >
              {status}
            </p>
          )}

          {enquiryId && (
            <div
              className="
                mt-4 rounded-lg border
                border-emerald-500/30
                bg-emerald-500/10 p-4
              "
            >
              <p
                className="
                  text-label-compact font-semibold
                  uppercase tracking-wider
                  text-foreground
                "
              >
                Enquiry reference
              </p>

              <p
                className="
                  mt-1 text-heading-h2-compact font-bold
                  tracking-wide text-foreground
                "
              >
                {enquiryId}
              </p>
            </div>
          )}
        </div>
      </form>
    </>
  );
}
